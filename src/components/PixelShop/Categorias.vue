<template>
  <nav class="loja-categorias">
    <!-- Percorre todas as categorias recebidas -->
    <button
      v-for="categoria in categorias"
      :key="categoria"
      type="button"

      :class="{
        ativa: categoriaSelecionada === categoria
      }"
      @click="selecionarCategoria(categoria)"
    >
      {{ categoria }}
    </button>

  </nav>
</template>

<script setup>

// ========================================
// 1. PROPRIEDADES RECEBIDAS
// ========================================

const props = defineProps({

  // Lista de categorias disponíveis.
  categorias: {
    type: Array,
    required: true
  },

  // Categoria atualmente selecionada.
  modelValue: {
    type: String,
    default: 'Todos'
  }

})


// ========================================
// 2. EVENTOS
// ========================================

// Informa ao componente pai quando a categoria mudar.
const emit = defineEmits(['update:modelValue'])


// ========================================
// 3. SELEÇÃO DA CATEGORIA
// ========================================

function selecionarCategoria(categoria) {
  emit('update:modelValue', categoria)
}

</script>

<style scoped>

/* Área que organiza os botões */
.loja-categorias {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 35px;
}

/* Botões das categorias */
.loja-categorias button {
  padding: 10px 16px;

  color: var(--text, #F2F5FA);
  background: var(--bar, #26324A);

  border: 2px solid var(--line, #55678A);
  border-radius: 5px;

  font-family: 'MinhaFonte', monospace;
  font-size: 19px;

  cursor: pointer;
  transition: 0.2s;
}

/* Efeito ao passar o mouse */
.loja-categorias button:hover {
  color: var(--ink, #0D1220);
  background: var(--gold, #F4C20D);
  border-color: var(--gold, #F4C20D);
}

/* Categoria selecionada */
.loja-categorias button.ativa {
  color: var(--ink, #0D1220);
  background: var(--gold, #F4C20D);
  border-color: var(--gold, #F4C20D);
}

/* Responsividade */
@media (max-width: 450px) {
  .loja-categorias {
    gap: 7px;
  }

  .loja-categorias button {
    padding: 8px 10px;
    font-size: 16px;
  }
}
</style>