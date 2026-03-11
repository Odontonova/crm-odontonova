import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { useEffect } from 'react';
import { Lead } from './useLeads';
import { useProfile } from './useProfile';
import { Tag } from './useTags';

export interface Attachment {
  id: string;
  message_id: string;
  file_path: string;
  file_type: 'imagem' | 'video' | 'audio' | 'pdf' | 'arquivo';
}

export interface Message {
  id: string;
  lead_id: string;
  user_id: string | null;
  conteudo: string;
  direcao: 'entrada' | 'saida';
  remetente: 'lead' | 'agente' | 'bot' | 'agente_crm';
  tipo_conteudo: string;
  criado_em: string;
  media_path: string | null;
  id_mensagem: string | null;
  message_attachments?: Attachment[];
}

export interface Conversation extends Lead {
  last_message_content?: string;
  last_message_timestamp?: string;
  last_message_type?: string;
  last_message_sender?: string;
  tags: Tag[];
}

export function useConversationsList() {
  const { profile } = useProfile();
  const queryClient = useQueryClient();
  const orgId = profile?.organization_id;
  const queryKey = ['conversations', orgId];

  useEffect(() => {
    if (!orgId) return;

    const messageChannel = supabase
      .channel('messages-list-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'mensagens' },
        () => { queryClient.invalidateQueries({ queryKey }); }
      )
      .subscribe();

    const leadChannel = supabase
      .channel('leads-list-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'leads' },
        () => { queryClient.invalidateQueries({ queryKey }); }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(messageChannel);
      supabase.removeChannel(leadChannel);
    };
  }, [orgId, queryClient, queryKey]);

  return useQuery({
    queryKey,
    queryFn: async () => {
      if (!orgId) return [];

      const { data, error } = await supabase
        .from('view_conversas')
        .select('*')
        .eq('organization_id', orgId)
        .order('ultimo_contato', { ascending: false, nullsFirst: false });

      if (error) throw error;
      
      return (data as any[]).map(conv => ({
        ...conv,
        tags: conv.tags || [],
        last_message_content: conv.last_message_content || 'Nenhuma mensagem ainda'
      })) as Conversation[];
    },
    enabled: !!orgId,
    staleTime: 1000 * 60,
  });
}

export function useMessages(leadId?: string) {
  const queryClient = useQueryClient();
  const queryKey = ['messages', leadId];

  useEffect(() => {
    if (!leadId) return;

    const channel = supabase
      .channel(`messages:${leadId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'mensagens',
          filter: `lead_id=eq.${leadId}`
        },
        () => {
          queryClient.invalidateQueries({ queryKey });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [leadId, queryClient, queryKey]);

  return useQuery({
    queryKey,
    queryFn: async () => {
      if (!leadId) return [];
      const { data, error } = await supabase
        .from('mensagens')
        .select(`
          *,
          message_attachments(*)
        `)
        .eq('lead_id', leadId)
        .order('criado_em', { ascending: true });

      if (error) throw error;
      return data as Message[];
    },
    enabled: !!leadId,
  });
}

export function useSendMessage() {
  const { user } = useAuth();

  return useMutation({
    mutationFn: async ({ leadId, content }: { leadId: string; content: string }) => {
      const { data: insertedMsg, error: dbError } = await supabase
        .from('mensagens')
        .insert({
          lead_id: leadId,
          user_id: user?.id,
          conteudo: content,
          direcao: 'saida',
          remetente: 'agente',
          tipo_conteudo: 'texto'
        })
        .select()
        .single();

      if (dbError) throw dbError;

      const { data: lead } = await supabase.from('leads').select('telefone').eq('id', leadId).single();

      await fetch('https://webhook.orbevision.shop/webhook/mensagens-crm-odontonova', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead_id: leadId,
          mensagem: content,
          url_midia: null,
          tipo: 'texto',
          titulo_pdf: null,
          telefone: lead?.telefone,
          user_id: user?.id,
          internal_msg_id: insertedMsg.id
        }),
      });

      return insertedMsg;
    },
  });
}

export function useDeleteConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (leadId: string) => {
      const { error } = await supabase
        .from('leads')
        .delete()
        .eq('id', leadId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
    },
  });
}

export function useDeleteMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ messageId, leadId, id_mensagem }: { messageId: string; leadId: string; id_mensagem: string | null }) => {
      const { error } = await supabase
        .from('mensagens')
        .delete()
        .eq('id', messageId);

      if (error) throw error;

      // Se tiver ID de mensagem externa (ex: WhatsApp), poderia chamar webhook aqui
      if (id_mensagem) {
        // Logica para deletar no WhatsApp se necessário
      }
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['messages', variables.leadId] });
      toast.success('Mensagem excluída com sucesso');
    },
    onError: (error) => {
      console.error('Erro ao deletar mensagem:', error);
      toast.error('Erro ao excluir mensagem');
    }
  });
}

export function useSendAudioMessage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ leadId, audioBlob }: { leadId: string; audioBlob: Blob }) => {
      const fileName = `${leadId}/${Date.now()}.ogg`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('media-mensagens')
        .upload(fileName, audioBlob, {
          contentType: 'audio/ogg',
          upsert: true
        });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('media-mensagens')
        .getPublicUrl(fileName);

      const { data: insertedMsg, error: dbError } = await supabase
        .from('mensagens')
        .insert({
          lead_id: leadId,
          user_id: user?.id,
          conteudo: publicUrl,
          direcao: 'saida',
          remetente: 'agente',
          tipo_conteudo: 'audio',
          media_path: publicUrl
        })
        .select()
        .single();

      if (dbError) throw dbError;

      const { data: lead } = await supabase.from('leads').select('telefone').eq('id', leadId).single();

      await fetch('https://webhook.orbevision.shop/webhook/mensagens-crm-odontonova', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead_id: leadId,
          mensagem: publicUrl,
          url_midia: publicUrl,
          tipo: 'audio',
          telefone: lead?.telefone,
          user_id: user?.id,
          internal_msg_id: insertedMsg.id
        }),
      });

      return insertedMsg;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['messages', variables.leadId] });
    }
  });
}

export function useSendAttachments() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ leadId, files }: { leadId: string; files: { file: File; caption: string }[] }) => {
      const { data: lead } = await supabase.from('leads').select('telefone').eq('id', leadId).single();
      
      for (const item of files) {
        const fileExt = item.file.name.split('.').pop();
        const fileName = `${leadId}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        const isImage = item.file.type.startsWith('image/');
        const isVideo = item.file.type.startsWith('video/');
        const isPdf = item.file.type === 'application/pdf';
        
        let type: 'imagem' | 'video' | 'pdf' | 'arquivo' = 'arquivo';
        if (isImage) type = 'imagem';
        else if (isVideo) type = 'video';
        else if (isPdf) type = 'pdf';

        const { error: uploadError } = await supabase.storage
          .from('media-mensagens')
          .upload(fileName, item.file);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('media-mensagens')
          .getPublicUrl(fileName);

        const { data: insertedMsg, error: dbError } = await supabase
          .from('mensagens')
          .insert({
            lead_id: leadId,
            user_id: user?.id,
            conteudo: item.caption || '',
            direcao: 'saida',
            remetente: 'agente',
            tipo_conteudo: type,
            media_path: publicUrl
          })
          .select()
          .single();

        if (dbError) throw dbError;

        await supabase.from('message_attachments').insert({
          message_id: insertedMsg.id,
          file_path: publicUrl,
          file_type: type
        });

        await fetch('https://webhook.orbevision.shop/webhook/mensagens-crm-odontonova', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            lead_id: leadId,
            mensagem: item.caption || (type === 'imagem' ? 'Foto' : type === 'video' ? 'Vídeo' : 'Arquivo'),
            url_midia: publicUrl,
            tipo: type,
            telefone: lead?.telefone,
            user_id: user?.id,
            internal_msg_id: insertedMsg.id
          }),
        });
      }
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['messages', variables.leadId] });
      toast.success('Arquivos enviados com sucesso');
    },
    onError: (error) => {
      console.error('Erro ao enviar arquivos:', error);
      toast.error('Erro ao enviar arquivos');
    }
  });
}