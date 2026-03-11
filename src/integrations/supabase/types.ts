export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      atividades: {
        Row: {
          campanha_id: string | null
          criado_em: string | null
          descricao: string
          id: string
          lead_id: string | null
          metadados: Json | null
          organization_id: string | null
          tipo: string
          usuario_id: string
        }
        Insert: {
          campanha_id?: string | null
          criado_em?: string | null
          descricao: string
          id?: string
          lead_id?: string | null
          metadados?: Json | null
          organization_id?: string | null
          tipo: string
          usuario_id: string
        }
        Update: {
          campanha_id?: string | null
          criado_em?: string | null
          descricao?: string
          id?: string
          lead_id?: string | null
          metadados?: Json | null
          organization_id?: string | null
          tipo?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "atividades_campanha_id_fkey"
            columns: ["campanha_id"]
            isOneToOne: false
            referencedRelation: "campanhas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "atividades_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "atividades_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "view_conversas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "atividades_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      cadencia_logs: {
        Row: {
          cadencia_id: string
          enviado_em: string | null
          id: string
          lead_id: string
          mensagem_erro: string | null
          organization_id: string
          passo_ordem: number
          status: string
        }
        Insert: {
          cadencia_id: string
          enviado_em?: string | null
          id?: string
          lead_id: string
          mensagem_erro?: string | null
          organization_id: string
          passo_ordem: number
          status: string
        }
        Update: {
          cadencia_id?: string
          enviado_em?: string | null
          id?: string
          lead_id?: string
          mensagem_erro?: string | null
          organization_id?: string
          passo_ordem?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "cadencia_logs_cadencia_id_fkey"
            columns: ["cadencia_id"]
            isOneToOne: false
            referencedRelation: "cadencias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cadencia_logs_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cadencia_logs_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "view_conversas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cadencia_logs_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      cadencia_passos: {
        Row: {
          arquivo_path: string | null
          cadencia_id: string
          conteudo: string | null
          criado_em: string | null
          id: string
          posicao_ordem: number
          tempo_espera: number
          tipo_mensagem: string
          unidade_tempo: string
        }
        Insert: {
          arquivo_path?: string | null
          cadencia_id: string
          conteudo?: string | null
          criado_em?: string | null
          id?: string
          posicao_ordem: number
          tempo_espera?: number
          tipo_mensagem?: string
          unidade_tempo?: string
        }
        Update: {
          arquivo_path?: string | null
          cadencia_id?: string
          conteudo?: string | null
          criado_em?: string | null
          id?: string
          posicao_ordem?: number
          tempo_espera?: number
          tipo_mensagem?: string
          unidade_tempo?: string
        }
        Relationships: [
          {
            foreignKeyName: "cadencia_passos_cadencia_id_fkey"
            columns: ["cadencia_id"]
            isOneToOne: false
            referencedRelation: "cadencias"
            referencedColumns: ["id"]
          },
        ]
      }
      cadencias: {
        Row: {
          atualizado_em: string | null
          criado_em: string | null
          descricao: string | null
          id: string
          nome: string
          organization_id: string
        }
        Insert: {
          atualizado_em?: string | null
          criado_em?: string | null
          descricao?: string | null
          id?: string
          nome: string
          organization_id: string
        }
        Update: {
          atualizado_em?: string | null
          criado_em?: string | null
          descricao?: string | null
          id?: string
          nome?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cadencias_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      campanhas: {
        Row: {
          atualizado_em: string | null
          contagem_conversoes: number | null
          contagem_destinatarios: number | null
          contagem_enviados: number | null
          contagem_respostas: number | null
          contagem_visualizados: number | null
          criado_em: string | null
          data_agendamento: string | null
          descricao: string | null
          id: string
          intervalo_segundos: number | null
          media_url: string | null
          nome: string
          organization_id: string | null
          segmento: string | null
          segmento_config: Json | null
          status: Database["public"]["Enums"]["campaign_status"] | null
          targeted_lead_ids: Json | null
          template_mensagem: string
          usuario_id: string
        }
        Insert: {
          atualizado_em?: string | null
          contagem_conversoes?: number | null
          contagem_destinatarios?: number | null
          contagem_enviados?: number | null
          contagem_respostas?: number | null
          contagem_visualizados?: number | null
          criado_em?: string | null
          data_agendamento?: string | null
          descricao?: string | null
          id?: string
          intervalo_segundos?: number | null
          media_url?: string | null
          nome: string
          organization_id?: string | null
          segmento?: string | null
          segmento_config?: Json | null
          status?: Database["public"]["Enums"]["campaign_status"] | null
          targeted_lead_ids?: Json | null
          template_mensagem: string
          usuario_id: string
        }
        Update: {
          atualizado_em?: string | null
          contagem_conversoes?: number | null
          contagem_destinatarios?: number | null
          contagem_enviados?: number | null
          contagem_respostas?: number | null
          contagem_visualizados?: number | null
          criado_em?: string | null
          data_agendamento?: string | null
          descricao?: string | null
          id?: string
          intervalo_segundos?: number | null
          media_url?: string | null
          nome?: string
          organization_id?: string | null
          segmento?: string | null
          segmento_config?: Json | null
          status?: Database["public"]["Enums"]["campaign_status"] | null
          targeted_lead_ids?: Json | null
          template_mensagem?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "campanhas_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      clientes: {
        Row: {
          atualizado_em: string | null
          avatar_url: string | null
          cep: string | null
          cidade: string | null
          criado_em: string | null
          criado_por: string | null
          customer_success_id: string | null
          data_inicio: string | null
          deletado_em: string | null
          dev_id: string | null
          documento: string | null
          duracao_meses: number | null
          email: string | null
          endereco_completo: string | null
          estado: string | null
          gestor_trafego_id: string | null
          id: string
          instagram: string | null
          mes_atual: number | null
          nome: string | null
          observacoes: string | null
          particularidades: string | null
          segmento: string | null
          squad_id: string | null
          status: string | null
          telefone: string | null
          tem_bonus: boolean | null
          tipo: string | null
          whatsapp: string | null
        }
        Insert: {
          atualizado_em?: string | null
          avatar_url?: string | null
          cep?: string | null
          cidade?: string | null
          criado_em?: string | null
          criado_por?: string | null
          customer_success_id?: string | null
          data_inicio?: string | null
          deletado_em?: string | null
          dev_id?: string | null
          documento?: string | null
          duracao_meses?: number | null
          email?: string | null
          endereco_completo?: string | null
          estado?: string | null
          gestor_trafego_id?: string | null
          id?: string
          instagram?: string | null
          mes_atual?: number | null
          nome?: string | null
          observacoes?: string | null
          particularidades?: string | null
          segmento?: string | null
          squad_id?: string | null
          status?: string | null
          telefone?: string | null
          tem_bonus?: boolean | null
          tipo?: string | null
          whatsapp?: string | null
        }
        Update: {
          atualizado_em?: string | null
          avatar_url?: string | null
          cep?: string | null
          cidade?: string | null
          criado_em?: string | null
          criado_por?: string | null
          customer_success_id?: string | null
          data_inicio?: string | null
          deletado_em?: string | null
          dev_id?: string | null
          documento?: string | null
          duracao_meses?: number | null
          email?: string | null
          endereco_completo?: string | null
          estado?: string | null
          gestor_trafego_id?: string | null
          id?: string
          instagram?: string | null
          mes_atual?: number | null
          nome?: string | null
          observacoes?: string | null
          particularidades?: string | null
          segmento?: string | null
          squad_id?: string | null
          status?: string | null
          telefone?: string | null
          tem_bonus?: boolean | null
          tipo?: string | null
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clientes_squad_id_fkey"
            columns: ["squad_id"]
            isOneToOne: false
            referencedRelation: "squads"
            referencedColumns: ["id"]
          },
        ]
      }
      configuracoes_clinica: {
        Row: {
          atualizado_em: string | null
          cnpj: string | null
          criado_em: string | null
          email: string | null
          endereco: Json | null
          formato_data: string | null
          fuso_horario: string | null
          horario_funcionamento: Json | null
          id: string
          mensagem_ausencia: string | null
          moeda: string | null
          nome: string
          organization_id: string | null
          telefone: string | null
          url_logo: string | null
          usuario_id: string
        }
        Insert: {
          atualizado_em?: string | null
          cnpj?: string | null
          criado_em?: string | null
          email?: string | null
          endereco?: Json | null
          formato_data?: string | null
          fuso_horario?: string | null
          horario_funcionamento?: Json | null
          id?: string
          mensagem_ausencia?: string | null
          moeda?: string | null
          nome: string
          organization_id?: string | null
          telefone?: string | null
          url_logo?: string | null
          usuario_id: string
        }
        Update: {
          atualizado_em?: string | null
          cnpj?: string | null
          criado_em?: string | null
          email?: string | null
          endereco?: Json | null
          formato_data?: string | null
          fuso_horario?: string | null
          horario_funcionamento?: Json | null
          id?: string
          mensagem_ausencia?: string | null
          moeda?: string | null
          nome?: string
          organization_id?: string | null
          telefone?: string | null
          url_logo?: string | null
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "configuracoes_clinica_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      criativos: {
        Row: {
          aplicativo: string | null
          atualizado_em: string | null
          conteudo: string | null
          criado_em: string | null
          id: string
          id_externo: string | null
          nome: string | null
          organization_id: string
          plataforma: string | null
          platform_metrics: Json | null
          titulo: string | null
          url_midia: string | null
          url_thumbnail: string | null
        }
        Insert: {
          aplicativo?: string | null
          atualizado_em?: string | null
          conteudo?: string | null
          criado_em?: string | null
          id?: string
          id_externo?: string | null
          nome?: string | null
          organization_id: string
          plataforma?: string | null
          platform_metrics?: Json | null
          titulo?: string | null
          url_midia?: string | null
          url_thumbnail?: string | null
        }
        Update: {
          aplicativo?: string | null
          atualizado_em?: string | null
          conteudo?: string | null
          criado_em?: string | null
          id?: string
          id_externo?: string | null
          nome?: string | null
          organization_id?: string
          plataforma?: string | null
          platform_metrics?: Json | null
          titulo?: string | null
          url_midia?: string | null
          url_thumbnail?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "criativos_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          content: string | null
          embedding: string | null
          id: number
          metadata: Json | null
        }
        Insert: {
          content?: string | null
          embedding?: string | null
          id?: number
          metadata?: Json | null
        }
        Update: {
          content?: string | null
          embedding?: string | null
          id?: number
          metadata?: Json | null
        }
        Relationships: []
      }
      entregaveis: {
        Row: {
          atualizado_em: string | null
          categoria: string | null
          checklist: Json | null
          cliente_id: string | null
          criado_em: string | null
          criado_por: string | null
          data_conclusao: string | null
          data_inicio: string | null
          data_prevista: string | null
          deletado_em: string | null
          descricao: string | null
          id: string
          mes_relacionado: number | null
          metadados: Json | null
          observacoes: string | null
          pilar: string | null
          prioridade: string | null
          progresso: number | null
          responsavel_id: string | null
          status: string | null
          subcategoria: string | null
          titulo: string
        }
        Insert: {
          atualizado_em?: string | null
          categoria?: string | null
          checklist?: Json | null
          cliente_id?: string | null
          criado_em?: string | null
          criado_por?: string | null
          data_conclusao?: string | null
          data_inicio?: string | null
          data_prevista?: string | null
          deletado_em?: string | null
          descricao?: string | null
          id?: string
          mes_relacionado?: number | null
          metadados?: Json | null
          observacoes?: string | null
          pilar?: string | null
          prioridade?: string | null
          progresso?: number | null
          responsavel_id?: string | null
          status?: string | null
          subcategoria?: string | null
          titulo: string
        }
        Update: {
          atualizado_em?: string | null
          categoria?: string | null
          checklist?: Json | null
          cliente_id?: string | null
          criado_em?: string | null
          criado_por?: string | null
          data_conclusao?: string | null
          data_inicio?: string | null
          data_prevista?: string | null
          deletado_em?: string | null
          descricao?: string | null
          id?: string
          mes_relacionado?: number | null
          metadados?: Json | null
          observacoes?: string | null
          pilar?: string | null
          prioridade?: string | null
          progresso?: number | null
          responsavel_id?: string | null
          status?: string | null
          subcategoria?: string | null
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "entregaveis_cliente_id_fkey"
            columns: ["cliente_id"]
            isOneToOne: false
            referencedRelation: "clientes"
            referencedColumns: ["id"]
          },
        ]
      }
      etapas: {
        Row: {
          cor: string
          criado_em: string | null
          em_funil: boolean | null
          id: number
          nome: string
          posicao_ordem: number | null
        }
        Insert: {
          cor: string
          criado_em?: string | null
          em_funil?: boolean | null
          id?: number
          nome: string
          posicao_ordem?: number | null
        }
        Update: {
          cor?: string
          criado_em?: string | null
          em_funil?: boolean | null
          id?: number
          nome?: string
          posicao_ordem?: number | null
        }
        Relationships: []
      }
      fontes: {
        Row: {
          criado_em: string | null
          id: string
          nome: string
          organization_id: string
        }
        Insert: {
          criado_em?: string | null
          id?: string
          nome: string
          organization_id: string
        }
        Update: {
          criado_em?: string | null
          id?: string
          nome?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fontes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      integracoes: {
        Row: {
          atualizado_em: string | null
          configuracoes: Json | null
          credenciais: Json | null
          criado_em: string | null
          id: string
          nome: string
          organization_id: string | null
          status: string | null
          tipo: string
          ultima_sincronizacao: string | null
          usuario_id: string
        }
        Insert: {
          atualizado_em?: string | null
          configuracoes?: Json | null
          credenciais?: Json | null
          criado_em?: string | null
          id?: string
          nome: string
          organization_id?: string | null
          status?: string | null
          tipo: string
          ultima_sincronizacao?: string | null
          usuario_id: string
        }
        Update: {
          atualizado_em?: string | null
          configuracoes?: Json | null
          credenciais?: Json | null
          criado_em?: string | null
          id?: string
          nome?: string
          organization_id?: string | null
          status?: string | null
          tipo?: string
          ultima_sincronizacao?: string | null
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "integracoes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      internal_ai_chat_messages: {
        Row: {
          cadencia_gerada_id: string | null
          content: string
          criado_em: string | null
          id: string
          lead_id: string | null
          organization_id: string | null
          role: string
          usuario_id: string | null
        }
        Insert: {
          cadencia_gerada_id?: string | null
          content: string
          criado_em?: string | null
          id?: string
          lead_id?: string | null
          organization_id?: string | null
          role: string
          usuario_id?: string | null
        }
        Update: {
          cadencia_gerada_id?: string | null
          content?: string
          criado_em?: string | null
          id?: string
          lead_id?: string | null
          organization_id?: string | null
          role?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "internal_ai_chat_messages_cadencia_gerada_id_fkey"
            columns: ["cadencia_gerada_id"]
            isOneToOne: false
            referencedRelation: "cadencias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "internal_ai_chat_messages_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "internal_ai_chat_messages_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "view_conversas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "internal_ai_chat_messages_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_cadencias: {
        Row: {
          cadencia_id: string
          criado_em: string | null
          erro_log: string | null
          id: string
          lead_id: string
          organization_id: string
          passo_atual_ordem: number | null
          proxima_execucao: string | null
          status: string | null
          status_ultima_execucao: string | null
          ultima_execucao: string | null
        }
        Insert: {
          cadencia_id: string
          criado_em?: string | null
          erro_log?: string | null
          id?: string
          lead_id: string
          organization_id: string
          passo_atual_ordem?: number | null
          proxima_execucao?: string | null
          status?: string | null
          status_ultima_execucao?: string | null
          ultima_execucao?: string | null
        }
        Update: {
          cadencia_id?: string
          criado_em?: string | null
          erro_log?: string | null
          id?: string
          lead_id?: string
          organization_id?: string
          passo_atual_ordem?: number | null
          proxima_execucao?: string | null
          status?: string | null
          status_ultima_execucao?: string | null
          ultima_execucao?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_cadencias_cadencia_id_fkey"
            columns: ["cadencia_id"]
            isOneToOne: false
            referencedRelation: "cadencias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_cadencias_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_cadencias_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "view_conversas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_cadencias_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_stage_history: {
        Row: {
          entered_at: string | null
          id: string
          lead_id: string
          organization_id: string
          stage_position: number
        }
        Insert: {
          entered_at?: string | null
          id?: string
          lead_id: string
          organization_id: string
          stage_position: number
        }
        Update: {
          entered_at?: string | null
          id?: string
          lead_id?: string
          organization_id?: string
          stage_position?: number
        }
        Relationships: [
          {
            foreignKeyName: "lead_stage_history_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_stage_history_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "view_conversas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_stage_history_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          agendamento: string | null
          atualizado_em: string | null
          cpf: string | null
          criado_em: string | null
          criativo_id: string | null
          data_nascimento: string | null
          email: string | null
          endereco: string | null
          etapa_id: number | null
          fonte: string | null
          genero: string | null
          ia_ativa: boolean | null
          ia_paused_until: string | null
          id: string
          idade: number | null
          nome: string | null
          organization_id: string | null
          origem: string | null
          posicao_pipeline: number | null
          procedimento_interesse: string | null
          queixa_principal: string | null
          resumo: string | null
          status: string | null
          telefone: string
          ultimo_contato: string | null
          usuario_id: string
        }
        Insert: {
          agendamento?: string | null
          atualizado_em?: string | null
          cpf?: string | null
          criado_em?: string | null
          criativo_id?: string | null
          data_nascimento?: string | null
          email?: string | null
          endereco?: string | null
          etapa_id?: number | null
          fonte?: string | null
          genero?: string | null
          ia_ativa?: boolean | null
          ia_paused_until?: string | null
          id?: string
          idade?: number | null
          nome?: string | null
          organization_id?: string | null
          origem?: string | null
          posicao_pipeline?: number | null
          procedimento_interesse?: string | null
          queixa_principal?: string | null
          resumo?: string | null
          status?: string | null
          telefone: string
          ultimo_contato?: string | null
          usuario_id: string
        }
        Update: {
          agendamento?: string | null
          atualizado_em?: string | null
          cpf?: string | null
          criado_em?: string | null
          criativo_id?: string | null
          data_nascimento?: string | null
          email?: string | null
          endereco?: string | null
          etapa_id?: number | null
          fonte?: string | null
          genero?: string | null
          ia_ativa?: boolean | null
          ia_paused_until?: string | null
          id?: string
          idade?: number | null
          nome?: string | null
          organization_id?: string | null
          origem?: string | null
          posicao_pipeline?: number | null
          procedimento_interesse?: string | null
          queixa_principal?: string | null
          resumo?: string | null
          status?: string | null
          telefone: string
          ultimo_contato?: string | null
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "leads_criativo_id_fkey"
            columns: ["criativo_id"]
            isOneToOne: false
            referencedRelation: "criativos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      leads_tags: {
        Row: {
          assigned_at: string | null
          lead_id: string
          tag_id: string
        }
        Insert: {
          assigned_at?: string | null
          lead_id: string
          tag_id: string
        }
        Update: {
          assigned_at?: string | null
          lead_id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "leads_tags_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_tags_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "view_conversas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_expenses: {
        Row: {
          amount: number
          created_at: string | null
          description: string | null
          expense_date: string
          id: string
          organization_id: string | null
        }
        Insert: {
          amount?: number
          created_at?: string | null
          description?: string | null
          expense_date?: string
          id?: string
          organization_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          description?: string | null
          expense_date?: string
          id?: string
          organization_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_expenses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      memoria_agente_moncao: {
        Row: {
          id: number
          message: Json
          session_id: string
        }
        Insert: {
          id?: number
          message: Json
          session_id: string
        }
        Update: {
          id?: number
          message?: Json
          session_id?: string
        }
        Relationships: []
      }
      mensagens: {
        Row: {
          conteudo: string | null
          criado_em: string | null
          direcao: string
          id: string
          id_mensagem: string | null
          lead_id: string | null
          media_path: string | null
          remetente: string
          tipo_conteudo: string | null
          user_id: string | null
        }
        Insert: {
          conteudo?: string | null
          criado_em?: string | null
          direcao: string
          id?: string
          id_mensagem?: string | null
          lead_id?: string | null
          media_path?: string | null
          remetente: string
          tipo_conteudo?: string | null
          user_id?: string | null
        }
        Update: {
          conteudo?: string | null
          criado_em?: string | null
          direcao?: string
          id?: string
          id_mensagem?: string | null
          lead_id?: string | null
          media_path?: string | null
          remetente?: string
          tipo_conteudo?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mensagens_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mensagens_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "view_conversas"
            referencedColumns: ["id"]
          },
        ]
      }
      mensagens_rapidas: {
        Row: {
          arquivo_path: string | null
          conteudo: string | null
          criado_em: string | null
          folder_id: string | null
          id: string
          organization_id: string
          position: number | null
          tipo: string
          titulo: string
        }
        Insert: {
          arquivo_path?: string | null
          conteudo?: string | null
          criado_em?: string | null
          folder_id?: string | null
          id?: string
          organization_id: string
          position?: number | null
          tipo: string
          titulo: string
        }
        Update: {
          arquivo_path?: string | null
          conteudo?: string | null
          criado_em?: string | null
          folder_id?: string | null
          id?: string
          organization_id?: string
          position?: number | null
          tipo?: string
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "mensagens_rapidas_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "quick_message_folders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mensagens_rapidas_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      message_attachments: {
        Row: {
          created_at: string | null
          file_path: string
          file_type: string
          id: string
          message_id: string
        }
        Insert: {
          created_at?: string | null
          file_path: string
          file_type: string
          id?: string
          message_id: string
        }
        Update: {
          created_at?: string | null
          file_path?: string
          file_type?: string
          id?: string
          message_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_attachments_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "mensagens"
            referencedColumns: ["id"]
          },
        ]
      }
      notificacoes: {
        Row: {
          criado_em: string | null
          id: string
          lead_id: string | null
          mensagem: string
          status: string | null
          user_id: string | null
        }
        Insert: {
          criado_em?: string | null
          id?: string
          lead_id?: string | null
          mensagem: string
          status?: string | null
          user_id?: string | null
        }
        Update: {
          criado_em?: string | null
          id?: string
          lead_id?: string | null
          mensagem?: string
          status?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notificacoes_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notificacoes_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "view_conversas"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_ai_prompts: {
        Row: {
          created_at: string | null
          id: string
          organization_id: string
          prompt: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          organization_id: string
          prompt?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          organization_id?: string
          prompt?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organization_ai_prompts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string | null
          id: string
          name: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      perfis: {
        Row: {
          atualizado_em: string | null
          criado_em: string | null
          id: string
          nome_completo: string | null
          organization_id: string | null
          telefone: string | null
          url_avatar: string | null
        }
        Insert: {
          atualizado_em?: string | null
          criado_em?: string | null
          id: string
          nome_completo?: string | null
          organization_id?: string | null
          telefone?: string | null
          url_avatar?: string | null
        }
        Update: {
          atualizado_em?: string | null
          criado_em?: string | null
          id?: string
          nome_completo?: string | null
          organization_id?: string | null
          telefone?: string | null
          url_avatar?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "perfis_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      quick_message_folders: {
        Row: {
          color: string | null
          created_at: string | null
          id: string
          name: string
          organization_id: string
          position: number | null
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          id?: string
          name: string
          organization_id: string
          position?: number | null
        }
        Update: {
          color?: string | null
          created_at?: string | null
          id?: string
          name?: string
          organization_id?: string
          position?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "quick_message_folders_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      squads: {
        Row: {
          criado_em: string | null
          descricao: string | null
          id: string
          nome: string
        }
        Insert: {
          criado_em?: string | null
          descricao?: string | null
          id?: string
          nome: string
        }
        Update: {
          criado_em?: string | null
          descricao?: string | null
          id?: string
          nome?: string
        }
        Relationships: []
      }
      tags: {
        Row: {
          color: string | null
          created_at: string | null
          id: string
          label_lid: string | null
          name: string
          organization_id: string
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          id?: string
          label_lid?: string | null
          name: string
          organization_id: string
        }
        Update: {
          color?: string | null
          created_at?: string | null
          id?: string
          label_lid?: string | null
          name?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tags_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      templates_mensagem: {
        Row: {
          atualizado_em: string | null
          categoria: string
          contagem_uso: number | null
          conteudo: string
          criado_em: string | null
          esta_ativo: boolean | null
          id: string
          nome: string
          organization_id: string | null
          usuario_id: string
          variaveis: Json | null
        }
        Insert: {
          atualizado_em?: string | null
          categoria: string
          contagem_uso?: number | null
          conteudo: string
          criado_em?: string | null
          esta_ativo?: boolean | null
          id?: string
          nome: string
          organization_id?: string | null
          usuario_id: string
          variaveis?: Json | null
        }
        Update: {
          atualizado_em?: string | null
          categoria?: string
          contagem_uso?: number | null
          conteudo?: string
          criado_em?: string | null
          esta_ativo?: boolean | null
          id?: string
          nome?: string
          organization_id?: string | null
          usuario_id?: string
          variaveis?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "templates_mensagem_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      usuarios_papeis: {
        Row: {
          criado_em: string | null
          id: string
          papel: Database["public"]["Enums"]["app_role"]
          usuario_id: string
        }
        Insert: {
          criado_em?: string | null
          id?: string
          papel: Database["public"]["Enums"]["app_role"]
          usuario_id: string
        }
        Update: {
          criado_em?: string | null
          id?: string
          papel?: Database["public"]["Enums"]["app_role"]
          usuario_id?: string
        }
        Relationships: []
      }
      vendas: {
        Row: {
          criado_em: string | null
          data_fechamento: string | null
          data_orcamento: string | null
          forma_pagamento: string | null
          id: string
          lead_id: string
          organization_id: string
          usuario_id: string | null
          valor_fechado: number
          valor_orcado: number | null
        }
        Insert: {
          criado_em?: string | null
          data_fechamento?: string | null
          data_orcamento?: string | null
          forma_pagamento?: string | null
          id?: string
          lead_id: string
          organization_id: string
          usuario_id?: string | null
          valor_fechado: number
          valor_orcado?: number | null
        }
        Update: {
          criado_em?: string | null
          data_fechamento?: string | null
          data_orcamento?: string | null
          forma_pagamento?: string | null
          id?: string
          lead_id?: string
          organization_id?: string
          usuario_id?: string | null
          valor_fechado?: number
          valor_orcado?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vendas_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendas_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "view_conversas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendas_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      view_conversas: {
        Row: {
          agendamento: string | null
          atualizado_em: string | null
          cpf: string | null
          criado_em: string | null
          criativo_id: string | null
          data_nascimento: string | null
          email: string | null
          endereco: string | null
          etapa_id: number | null
          fonte: string | null
          genero: string | null
          ia_ativa: boolean | null
          ia_paused_until: string | null
          id: string | null
          idade: number | null
          last_message_content: string | null
          last_message_sender: string | null
          last_message_timestamp: string | null
          last_message_type: string | null
          nome: string | null
          organization_id: string | null
          origem: string | null
          posicao_pipeline: number | null
          procedimento_interesse: string | null
          queixa_principal: string | null
          resumo: string | null
          status: string | null
          telefone: string | null
          ultimo_contato: string | null
          usuario_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_criativo_id_fkey"
            columns: ["criativo_id"]
            isOneToOne: false
            referencedRelation: "criativos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      get_my_org_id: { Args: never; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      update_stages_order: { Args: { stages_data: Json }; Returns: undefined }
    }
    Enums: {
      app_role: "admin" | "atendente" | "dentista" | "visualizador"
      campaign_status: "draft" | "active" | "scheduled" | "completed" | "paused"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "atendente", "dentista", "visualizador"],
      campaign_status: ["draft", "active", "scheduled", "completed", "paused"],
    },
  },
} as const