import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { useAuthStore } from '../stores/auth'

export function useLoginForm() {
  const auth = useAuthStore()
  const router = useRouter()
  const username = ref('emilys')
  const password = ref('emilyspass')
  const loading = ref(false)

  async function submit() {
    loading.value = true
    try {
      await auth.login(username.value, password.value)
      message.success('Вы вошли в систему')
      router.push({ name: 'tasks' })
    } catch (e) {
      message.error(e.response?.data?.message || e.message)
    } finally {
      loading.value = false
    }
  }

  return { username, password, loading, submit }
}
