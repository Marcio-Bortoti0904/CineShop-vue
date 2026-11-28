<template>
    <main class="conteudo-filmes">
        <Header />
        <div class="pagina-prod">
            <DetalhesProd 
            v-if="dadosProdutos"
            :produtos="dadosProdutos"
            />
        </div>
    </main>
</template>

<script setup>
import { useRoute } from 'vue-router'
import DetalhesProd from '../components/PixelShop/DetalhesProduto.vue'
import { produtos } from '../data/produtos'
const route = useRoute()

const dadosProdutos = computed(() => {
  return produtos.find(
    produto => produto.id === Number(route.params.id)
  )
})
</script>