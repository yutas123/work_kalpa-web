import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'

export default function useInformationDetail(id: number) {
  const { $api } = useApiClient()
  const { data, error, isLoading } = $api.useQuery(
    'get',
    '/api/service/v1/informationdetail',
    {
      params: {
        query: {
          informationId: id,
        },
      },
    },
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
    information: data?.data?.information || null,
    error,
    isLoading,
  }
}
