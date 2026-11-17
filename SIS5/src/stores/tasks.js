import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref([
    { id: 1, title: 'Прочитать задание SIS5', done: true },
    { id: 2, title: 'Сделать Pinia store', done: false }
  ])

  const total = computed(() => tasks.value.length)
  const doneCount = computed(() => tasks.value.filter((t) => t.done).length)

  function addTask(title) {
    tasks.value.push({ id: Date.now(), title, done: false })
  }

  function toggleTask(id) {
    const task = tasks.value.find((t) => t.id === id)
    if (task) task.done = !task.done
  }

  function removeTask(id) {
    tasks.value = tasks.value.filter((t) => t.id !== id)
  }

  return { tasks, total, doneCount, addTask, toggleTask, removeTask }
})
