<script setup>
import { useTaskStore } from '../stores/tasks'

defineProps({ tasks: Array })
const store = useTaskStore()
</script>

<template>
  <a-empty v-if="!tasks.length" description="Задач нет" />
  <a-list v-else bordered :data-source="tasks">
    <template #renderItem="{ item }">
      <a-list-item>
        <a-checkbox :checked="item.done" @change="store.toggleTask(item.id)">
          <span :style="{ textDecoration: item.done ? 'line-through' : 'none' }">
            {{ item.title }}
          </span>
        </a-checkbox>
        <template #actions>
          <a-popconfirm title="Удалить задачу?" @confirm="store.removeTask(item.id)">
            <a-button type="link" danger>Удалить</a-button>
          </a-popconfirm>
        </template>
      </a-list-item>
    </template>
  </a-list>
</template>
