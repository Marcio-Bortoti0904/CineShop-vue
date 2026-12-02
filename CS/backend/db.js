const fs = require('node:fs')
const path = require('node:path')
const { DatabaseSync } = require('node:sqlite')

const arquivoConfigurado = process.env.DB_FILE
const caminhoBanco = arquivoConfigurado
  ? path.resolve(__dirname, arquivoConfigurado)
  : path.join(__dirname, 'data', 'cineshop.sqlite')

const arquivoBanco = fs.statSync(caminhoBanco, { throwIfNoEntry: false })
if (!arquivoBanco?.isFile() || arquivoBanco.size === 0) {
  throw new Error(
    'SQLite ausente ou vazio. Coloque o banco original em backend/data/cineshop.sqlite ou configure DB_FILE.'
  )
}
