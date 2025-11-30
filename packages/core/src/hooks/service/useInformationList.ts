import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'

export default function useInformationList() {
  const { $api } = useApiClient()
  const { data, error, isLoading } = $api.useQuery(
    'get',
    '/api/service/v1/informationlist',
    {},
    {
      retry: false,
    }
  )

  if (error && error.status) {
    throw {
      message: error?.status?.toString(),
    }
  }

  return {
    informationList: data?.data?.information || [],
    error,
    isLoading,
  }
}
