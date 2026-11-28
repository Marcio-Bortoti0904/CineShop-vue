
import { reactive } from 'vue'

// Estado único do carrinho.
export const carrinho = reactive([])

// Adiciona um produto.
export function adicionarProduto(produto) {
  const existente = carrinho.find(
    item => item.id === produto.id
  )

  if (existente) {
    existente.q++
    return
  }

  carrinho.push({
    ...produto,
    q: 1
  })
}

// Altera a quantidade.
export function atualizarQuantidade(id, quantidade) {
  const item = carrinho.find(
    produto => produto.id === id
  )

  if (!item) return

  item.q += quantidade

  if (item.q <= 0) {
    removerProduto(id)
  }
}

// Remove um produto.
export function removerProduto(id) {
  const indice = carrinho.findIndex(
    item => item.id === id
  )

  if (indice !== -1) {
    carrinho.splice(indice, 1)
  }
}

// Limpa o carrinho.
export function limparCarrinho() {
  carrinho.splice(0, carrinho.length)
}