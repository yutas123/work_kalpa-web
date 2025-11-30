import { useAuthStore } from '@kalpa-web/core/store/useAuthStore'

const useAuth = () => {
  const authStore = useAuthStore()
  return {
    ...authStore,
  }
}

export { useAuth }
