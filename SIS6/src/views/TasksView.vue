<script setup>
import { useRouter } from 'vue-router'
import { useTaskStore } from '../stores/tasks'
import { useAuthStore } from '../stores/auth'
import { useTaskFilter } from '../composables/useTaskFilter'
import TaskForm from '../components/TaskForm.vue'
import TaskFilters from '../components/TaskFilters.vue'
import TaskList from '../components/TaskList.vue'

const store = useTaskStore()
const auth = useAuthStore()
const router = useRouter()
const { status, search, filtered } = useTaskFilter()

function handleLogout() {
  auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div style="max-width: 700px; margin: 24px auto; padding: 0 16px">
    <a-flex justify="space-between" align="center" style="margin-bottom: 16px">
      <a-typography-title :level="2" style="margin: 0">Task Manager</a-typography-title>
      <a-space>
        <span>{{ auth.username }}</span>
        <a-button @click="handleLogout">Выйти</a-button>
      </a-space>
    </a-flex>

    <a-row :gutter="16" style="margin-bottom: 16px">
      <a-col :span="8">
        <a-card><a-statistic title="Всего" :value="store.total" /></a-card>
      </a-col>
      <a-col :span="8">
        <a-card><a-statistic title="Выполнено" :value="store.doneCount" /></a-card>
      </a-col>
      <a-col :span="8">
        <a-card><a-statistic title="Осталось" :value="store.total - store.doneCount" /></a-card>
      </a-col>
    </a-row>

    <a-card>
      <TaskForm />
      <TaskFilters v-model:status="status" v-model:search="search" />
      <TaskList :tasks="filtered" />
    </a-card>
  </div>
</template>
