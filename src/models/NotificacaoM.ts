export interface Notificacao {
  id_notificacao?: string;
  id_usuario: number;
  id_mensagem: number;
  tipo_notificacao: string;
  data_hora_criacao?: string;
  status: string;
}
