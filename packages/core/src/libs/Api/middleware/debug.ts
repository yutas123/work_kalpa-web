import { type Middleware } from 'openapi-fetch'

/**
 * エンドポイントデバッグ用ミドルウェア
 */
const debugMiddleware: Middleware = {
  async onResponse({ response }) {
    /**
     * デバッグしたいエンドポイント追加
     */
    const debugEndpoint = [
      'debug',
      // '/service/v1/me/profile'
    ]
    if (
      debugEndpoint.some((endpoint) => response.url.indexOf(endpoint) !== -1)
    ) {
      const text = await response.text()
      return new Response(text, {
        status: 503,
        statusText: 'Service Unavailable',
        headers: response.headers,
      })
    }
  },
}

export default debugMiddleware
