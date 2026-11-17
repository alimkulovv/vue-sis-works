<script setup>
import { useTaskForm } from '../composables/useTaskForm'

const { title, submit } = useTaskForm()
</script>

<template>
  <a-input-search
    v-model:value="title"
    enter-button="Добавить"
    placeholder="Новая задача"
    style="margin-bottom: 16px"
    @search="submit"
  />
</template>
