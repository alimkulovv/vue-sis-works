<script setup>
import { useTaskStore } from './stores/tasks'
import { useTaskFilter } from './composables/useTaskFilter'
import TaskForm from './components/TaskForm.vue'
import TaskFilters from './components/TaskFilters.vue'
import TaskList from './components/TaskList.vue'

const store = useTaskStore()
const { status, search, filtered } = useTaskFilter()
</script>

<template>
  <div style="max-width: 700px; margin: 24px auto; padding: 0 16px">
    <a-typography-title :level="2">Task Manager</a-typography-title>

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
