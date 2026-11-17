<script setup>
import { useLoginForm } from '../composables/useLoginForm'

const { username, password, loading, submit } = useLoginForm()
</script>

<template>
  <div style="max-width: 360px; margin: 80px auto; padding: 0 16px">
    <a-card title="Вход в Task Manager">
      <a-space direction="vertical" style="width: 100%">
        <a-input v-model:value="username" placeholder="Username" />
        <a-input-password v-model:value="password" placeholder="Password" @press-enter="submit" />
        <a-button type="primary" block :loading="loading" @click="submit">Войти</a-button>
      </a-space>
    </a-card>
  </div>
</template>
