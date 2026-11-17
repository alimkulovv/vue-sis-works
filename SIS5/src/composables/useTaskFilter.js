import { ref, computed } from 'vue'
import { useTaskStore } from '../stores/tasks'

export function useTaskFilter() {
  const store = useTaskStore()
  const status = ref('all')
  const search = ref('')

  const filtered = computed(() =>
    store.tasks.filter((t) => {
      const byStatus =
        status.value === 'all' ? true : status.value === 'done' ? t.done : !t.done
      const bySearch = t.title.toLowerCase().includes(search.value.toLowerCase())
      return byStatus && bySearch
    })
  )

  return { status, search, filtered }
}
