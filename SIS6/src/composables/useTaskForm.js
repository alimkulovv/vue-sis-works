import { ref } from 'vue'
import { message } from 'ant-design-vue'
import { useTaskStore } from '../stores/tasks'

export function useTaskForm() {
  const store = useTaskStore()
  const title = ref('')

  function submit() {
    const text = title.value.trim()
    if (!text) {
      message.warning('Введите название задачи')
      return
    }
    store.addTask(text)
    title.value = ''
    message.success('Задача добавлена')
  }

  return { title, submit }
}
