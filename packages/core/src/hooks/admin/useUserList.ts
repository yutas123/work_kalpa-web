import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'

export default function useUserList() {
  const { $api } = useApiClient()
  const { data, error, isLoading } = $api.useQuery(
    'get',
    '/api/admin/v1/userlist',
    {},
    {
      retry: false,
    }
  )

  if (error && error.status) {
    throw {
      message: error.status.toString(),
    }
  }

  const userList =
    data?.data?.users.map((user, index) => {
      return {
        id: index,
        userid: user.cognitoUserName,
        mailaddress: user.mailaddress,
      }
    }) || []

  // console.log('new useUserList', data)

  return {
    userList: userList,
    error,
    isLoading,
  }
}
