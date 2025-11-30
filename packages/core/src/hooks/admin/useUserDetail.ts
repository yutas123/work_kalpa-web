import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'
import { useEffect, useState } from 'react'

export interface UserDetail {
  cognitousername: string
  mailaddress: string
  memo?: string | null
}

export default function useUserDetail(mailaddress: string) {
  const { $api } = useApiClient()
  const { mutateAsync, error, isPending } = $api.useMutation(
    'post',
    '/api/admin/v1/userdetail'
  )

  const [user, setUser] = useState<UserDetail | null>(null)
  const fetchUserDetail = async (mailaddress: string) => {
    console.log('mailaddress', mailaddress)
    try {
      const response = await mutateAsync({ body: { mailaddress: mailaddress } })
      const user = response.data?.user || null
      setUser(user)
      return response
    } catch (error) {
      console.error('Error fetching user detail:', error)
      throw error
    }
  }

  useEffect(() => {
    if (!mailaddress) return
    fetchUserDetail(mailaddress)
  }, [mailaddress])

  return {
    fetchUserDetail,
    user,
    isLoading: isPending,
    error,
  }
}
