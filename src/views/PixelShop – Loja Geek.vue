
<template>
  <main class="pixelshop-page">

    <Header
      v-model="busca"
      :usuario="usuario"
      :quantidade-carrinho="quantidadeCarrinho"
      @abrir-perfil="abrirPerfilOuLogin"
      @abrir-carrinho="carrinhoAberto = true"
    />

    <section class="conteudo-filmes">
      <div class="loja-container">

        <Categorias
          v-model="categoriaSelecionada"
          :categorias="categorias"
        />

        <div class="resultado-busca">
          <h2>
            {{ categoriaSelecionada === 'Todos'
              ? 'Todos os produtos'
              : categoriaSelecionada
            }}
          </h2>

          <span>
            {{ produtosFiltrados.length }} produto(s)
          </span>
        </div>

        <LojaProdutos
          :produtos="produtosFiltrados"
        />

      </div>
    </section>

    <Carrinho
      :aberto="carrinhoAberto"
      :carrinho="carrinho"
      :subtotal="subtotal"
      @fechar="carrinhoAberto = false"
      @alterar-quantidade="alterarQuantidade"
      @remover="removerDoCarrinho"
    />

    <div
      v-if="modalAberto"
      class="perfil-overlay"
      @click.self="fecharModal"
    >
      <div class="perfil-box">

        <button
          class="fechar"
          type="button"
          @click="fecharModal"
        >
          ✕
        </button>

        <Login_perfil
          :modal-tipo="modalTipo"
          :login-dados="loginDados"
          :usuario="usuario"
          @entrar="entrar"
          @sair="sair"
        />

      </div>
    </div>

    <NotificacaoLoja
      :visivel="Boolean(mensagem)"
      :mensagem="mensagem"
    />

    <Mascote />

  </main>
</template>

<script setup>
import { computed, ref } from 'vue'

import Header from '../components/cabecalho/Header.vue'
import Categorias from '../components/PixelShop/Categorias.vue'
import LojaProdutos from '../components/PixelShop/Produtos.vue'
import Carrinho from '../components/PixelShop/Carrinho.vue'
import NotificacaoLoja from '../components/PixelShop/notificacaoLoja.vue'
import Mascote from '../components/mascote/Mascote.vue'
import Login_perfil from './Login_perfil.vue'

import { useAuth } from '../data/avatar.js'
import { produtos } from '../data/produtos.js'

// AUTENTICAÇÃO

const {
  usuario,
  modalAberto,
  modalTipo,
  loginDados,
  abrirPerfilOuLogin,
  entrar,
  sair,
  fecharModal
} = useAuth()

// CATEGORIAS

const categorias = [
  'Todos',
  'Games',
  'Anime',
  'Desenhos',
  'Filmes e Séries',
  'Colecionáveis',
  'HQs e Mangás'
]

const categoriasPorProduto = {
  1: 'Colecionáveis',
  2: 'Filmes e Séries',
  3: 'Colecionáveis',
  4: 'Filmes e Séries',
  5: 'HQs e Mangás',
  6: 'Colecionáveis',
  7: 'Games'
}

const categoriaSelecionada = ref('Todos')
const busca = ref('')

// PRODUTOS

const listaProdutos = computed(() =>
  produtos.map(produto => ({
    ...produto,
    categoria: categoriasPorProduto[produto.id] || 'Colecionáveis'
  }))
)

const produtosFiltrados = computed(() => {
  const termo = busca.value.trim().toLowerCase()

  return listaProdutos.value.filter(produto => {
    const correspondeCategoria =
      categoriaSelecionada.value === 'Todos' ||
      produto.categoria === categoriaSelecionada.value

    const correspondeBusca =
      produto.titulo.toLowerCase().includes(termo)

    return correspondeCategoria && correspondeBusca
  })
})


import {
  carrinho,
  atualizarQuantidade,
  removerProduto
} from '../data/carrinho.js'

const quantidadeCarrinho = computed(() =>
  carrinho.reduce((total, item) => total + item.q, 0)
)

const subtotal = computed(() =>
  carrinho.reduce((total, item) => {
    return typeof item.preco === 'number'
      ? total + item.preco * item.q
      : total
  }, 0)
)

function alterarQuantidade({ id, quantidade }) {
  atualizarQuantidade(id, quantidade)
}

function removerDoCarrinho(id) {
  removerProduto(id)
}


// NOTIFICAÇÕES

const mensagem = ref('')
let temporizador = null

function mostrarNotificacao(texto) {
  mensagem.value = texto

  clearTimeout(temporizador)

  temporizador = setTimeout(() => {
    mensagem.value = ''
  }, 2500)
}

// EXPOSIÇÃO DAS FUNÇÕES DE CARRINHO
// O componente de produtos poderá reutilizar esta lógica
// futuramente através de uma store compartilhada.

function adicionarAoCarrinho(produto) {
  if (!usuario.value) {
    abrirPerfilOuLogin()
    return
  }

  const existente = carrinho.value.find(
    item => item.id === produto.id
  )

  if (existente) {
    existente.q++
  } else {
    carrinho.value.push({
      ...produto,
      q: 1
    })
  }

  mostrarNotificacao('Produto adicionado ao carrinho!')
}
</script>

<style scoped>
.pixelshop-page {
  min-height: 100vh;
  background: var(--bg, #3B4A66);
  color: var(--text, #F2F5FA);
  font-family: 'MinhaFonte', monospace;
}

.loja-container {
  width: min(1200px, 92%);
  margin: 0 auto;
  padding: 40px 0 80px;
}

.resultado-busca {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 20px;
}

.resultado-busca h2 {
  font-size: 27px;
}

.resultado-busca span {
  color: var(--muted, #B9C3D6);
  font-size: 18px;
}

.perfil-overlay {
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: grid;
  place-items: center;
  padding: 15px;
  background: rgba(0, 0, 0, 0.75);
}

.perfil-box {
  position: relative;
  width: min(600px, 100%);
  padding: 25px;
  background: var(--bg, #3B4A66);
  border: 4px solid var(--gold, #F4C20D);
}

.fechar {
  position: absolute;
  top: 8px;
  right: 8px;
  cursor: pointer;
}

@media (max-width: 600px) {
  .loja-container {
    width: 94%;
    padding-top: 25px;
  }

  .resultado-busca h2 {
    font-size: 21px;
  }
}
</style>