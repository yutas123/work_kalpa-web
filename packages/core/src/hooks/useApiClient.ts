'use client'

import { clientConfig } from '@kalpa-web/core/libs/Api/clientConfig'
import authMiddleware from '@kalpa-web/core/libs/Api/middleware/auth'
import debugMiddleware from '@kalpa-web/core/libs/Api/middleware/debug'
import { useRouter } from 'next/navigation'
import createFetchClient, { type Middleware } from 'openapi-fetch'
import createClient from 'openapi-react-query'
import { useCallback, useMemo } from 'react'

export function useApiClient() {
  const router = useRouter()

  const authMiddlewareHook: Middleware = useMemo(() => authMiddleware, [])

  const errorRedirectMiddlewareHooks: Middleware = useMemo(
    () => ({
      async onResponse({ response }) {
        if (!response.ok) {
          if (response.status === 503) {
            router.push('/maintenance')
            return response
          }
          throw response
        } else {
          return response
        }
      },
    }),
    [router]
  )

  const debugMiddlewareHooks: Middleware = useMemo(() => debugMiddleware, [])

  const clientWithMiddleware = useCallback(() => {
    const fetchClient = createFetchClient<ApiPaths>(clientConfig)

    fetchClient.use(authMiddlewareHook)
    fetchClient.use(errorRedirectMiddlewareHooks)
    fetchClient.use(debugMiddlewareHooks)

    return fetchClient
  }, [errorRedirectMiddlewareHooks, authMiddlewareHook, debugMiddlewareHooks])

  const $api = useMemo(() => {
    const fetchClient = clientWithMiddleware()
    const client = createClient(fetchClient)

    return client
  }, [clientWithMiddleware])

  return {
    $api,
  }
}
