<template>
  <section class="loja-produtos">
    <!-- Mensagem quando nenhum produto corresponde à pesquisa -->
    <p v-if="produtos.length === 0" class="mensagem-vazia">
      Nenhum produto encontrado.
    </p>

    <!-- Grade de produtos -->
    <div v-else class="produtos-grid">

      <Produtocard
        v-for="produto in produtos"
        :key="produto.id"
        :produto="produto"
        @ver-detalhes="emit('ver-detalhes', $event)"
      />

    </div>

  </section>
</template>

<script setup>
import Produtocard from '../card/Produtocard.vue';

// Recebe a lista que será exibida.
defineProps({
  produtos: {
    type: Array,
    required: true
  }
})

// Repassa o evento do cartão para o componente principal.
const emit = defineEmits(['ver-detalhes'])
</script>

<style scoped>
.loja-produtos {
  width: 100%;
}

.produtos-grid {
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(220px, 1fr)
  );
  gap: 20px;
}

.mensagem-vazia {
  padding: 30px;
  text-align: center;
  color: var(--muted, #B9C3D6);
  font-family: 'VT323', monospace;
  font-size: 24px;
}

@media (max-width: 600px) {
  .produtos-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
}

@media (max-width: 380px) {
  .produtos-grid {
    grid-template-columns: 1fr;
  }
}
</style>