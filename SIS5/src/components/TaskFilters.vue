<script setup>
const status = defineModel('status')
const search = defineModel('search')
</script>

<template>
  <a-space wrap style="margin-bottom: 16px">
    <a-radio-group v-model:value="status" button-style="solid">
      <a-radio-button value="all">Все</a-radio-button>
      <a-radio-button value="done">Выполнено</a-radio-button>
      <a-radio-button value="pending">В процессе</a-radio-button>
    </a-radio-group>
    <a-input v-model:value="search" placeholder="Поиск" allow-clear />
  </a-space>
</template>
