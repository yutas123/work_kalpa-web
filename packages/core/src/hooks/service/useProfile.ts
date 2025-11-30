import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'

export default function useProfile() {
  const { $api } = useApiClient()
  const { data, error, isLoading } = $api.useQuery(
    'get',
    '/api/service/v1/me/profile',
    {},
    {
      retry: false,
    }
  )

  // TODO: templateで使用するhooksがerror throw時に無限ループ
  // if (error && error.status) {
  //   throw {
  //     message: error.status.toString(),
  //   }
  // }

  return {
    profile: data?.data || {
      cognitoUserName: '',
      nickName: '',
      mailaddress: '',
      imageUrl: null,
    },
    error,
    isLoading,
  }
}
