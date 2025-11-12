import { Notificacao } from "./NotificacaoM";
import { UUID } from "./UUID";

export class NotificacaoModel implements Notificacao {
  id_notificacao: string;
  id_usuario: number;
  id_mensagem: number;
  tipo_notificacao: string;
  data_hora_criacao?: string;
  status: string;

  constructor(data: Notificacao) {
    this.id_notificacao = new UUID(data.id_notificacao).value;
    this.id_usuario = data.id_usuario;
    this.id_mensagem = data.id_mensagem;
    this.tipo_notificacao = data.tipo_notificacao;
    this.data_hora_criacao = data.data_hora_criacao;
    this.status = data.status;
  }
}
