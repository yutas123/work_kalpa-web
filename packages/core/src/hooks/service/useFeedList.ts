import { useApiClient } from '@kalpa-web/core/hooks/useApiClient'
import type { PathsWithMethod } from 'openapi-typescript-helpers'
import { useMemo } from 'react'

export interface UseFeedListParams {
  pagerNumCurrent: number
}

export type FeedListType = 'all' | 'liked-feeds' | 'my-feeds' | 'user-feeds'

export default function useFeedList(
  type: FeedListType,
  params: UseFeedListParams,
  cognitoUserName?: string
) {
  const { $api } = useApiClient()
  const apiPath = useMemo(() => {
    const apiMap: Record<FeedListType, PathsWithMethod<ApiPaths, 'get'>> = {
      all: '/api/service/v1/feeds',
      'liked-feeds': '/api/service/v1/me/liked-feeds',
      'my-feeds': '/api/service/v1/me/feeds',
      'user-feeds': '/api/service/v1/users/{cognitoUserName}/feeds',
    }

    return (apiMap[type] || apiMap.all) as PathsWithMethod<ApiPaths, 'get'>
  }, [type])

  const { data, error, isLoading } = $api.useQuery(
    'get',
    apiPath,
    {
      params: {
        query: params,
      },
    },
    {
      enabled: Boolean(params?.pagerNumCurrent),
      retry: false,
    }
  )

  if (error && error.status) {
    throw {
      message: error?.status?.toString(),
    }
  }

  const feedList = useMemo(() => {
    if (type === 'user-feeds' && cognitoUserName) {
      if (data?.data && 'feeds' in data.data) {
        return (
          data.data.feeds.map((feed) => ({
            ...feed,
            userInfo: {
              ...feed.userInfo,
              cognitoUserName,
            },
          })) || []
        )
      }
    } else {
      if (data?.data && 'feeds' in data.data) {
        return data.data.feeds || []
      }
    }
    return []
  }, [data, type, cognitoUserName])

  const feedPagerNumCurrent = useMemo(() => {
    if (data?.data && 'pagerNumCurrent' in data.data) {
      return data.data.pagerNumCurrent
    }
    return 0
  }, [data])

  const isFeedLastPage = useMemo(() => {
    if (data?.data && 'isLastPage' in data.data) {
      return data.data.isLastPage
    }
    return false
  }, [data])

  return {
    feedList,
    feedPagerNumCurrent,
    isFeedLastPage,
    error,
    isLoading,
  }
}
