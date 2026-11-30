class Mensagem {
  constructor(dados) {
    this.id = dados.id
    this.de = dados.de ?? dados.remetente_id
    this.texto = dados.texto ?? dados.conteudo
    this.data = dados.data ?? dados.data_hora
  }
  toJSON() { return { ...this } }
}
module.exports = Mensagem
