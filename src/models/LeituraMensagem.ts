import { LeituraMensagem } from "./LeituraM";
import { UUID } from "./UUID";

export class LeituraMensagemModel implements LeituraMensagem {
  id_leitura: string;
  id_mensagem: number;
  id_usuario: number;
  data_hora_leitura?: string;

  constructor(data: LeituraMensagem) {
    this.id_leitura = new UUID(data.id_leitura).value;
    this.id_mensagem = data.id_mensagem;
    this.id_usuario = data.id_usuario;
    this.data_hora_leitura = data.data_hora_leitura;
  }
}
