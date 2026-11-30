// Banco SQLite local: não exige servidor MySQL instalado.
// Requer Node.js 22.13 ou superior (módulo node:sqlite).
const fs = require('node:fs')
const path = require('node:path')
const { DatabaseSync } = require('node:sqlite')

const pastaDados = path.join(__dirname, 'data')
fs.mkdirSync(pastaDados, { recursive: true })
const caminhoBanco = process.env.DB_FILE
  ? path.resolve(process.env.DB_FILE)
  : path.join(pastaDados, 'cineshop.sqlite')

const banco = new DatabaseSync(caminhoBanco)
banco.exec('PRAGMA foreign_keys = ON')
banco.exec('PRAGMA busy_timeout = 5000')

// Serializa operações para que uma transação não seja misturada com outra.
let fila = Promise.resolve()
async function adquirir() {
  let liberar
  const anterior = fila
  fila = new Promise(resolve => { liberar = resolve })
  await anterior
  return liberar
}

function executar(sql, params = []) {
  const comando = String(sql).trim()
  const leitura = /^(SELECT|PRAGMA|WITH|EXPLAIN)\b/i.test(comando)
  const stmt = banco.prepare(comando)
  if (leitura) return [stmt.all(...params)]
  const resultado = stmt.run(...params)
  return [{
    insertId: Number(resultado.lastInsertRowid || 0),
    affectedRows: Number(resultado.changes || 0)
  }]
}

const conexao = {
  async query(sql, params = []) {
    const liberar = await adquirir()
    try { return executar(sql, params) }
    finally { liberar() }
  },

  async getConnection() {
    const liberar = await adquirir()
    let encerrada = false
    return {
      async query(sql, params = []) { return executar(sql, params) },
      async beginTransaction() { banco.exec('BEGIN IMMEDIATE') },
      async commit() { banco.exec('COMMIT') },
      async rollback() {
        try { banco.exec('ROLLBACK') } catch (erro) {
          if (!String(erro.message).includes('no transaction')) throw erro
        }
      },
      release() {
        if (!encerrada) { encerrada = true; liberar() }
      }
    }
  }
}

module.exports = conexao