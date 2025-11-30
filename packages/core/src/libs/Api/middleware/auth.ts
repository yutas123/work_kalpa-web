import { CognitoAuth } from '@kalpa-web/core/libs/Cognito/auth'
import { type Middleware } from 'openapi-fetch'

/**
 * Authentication middleware to add Bearer token to requests
 */
const authMiddleware: Middleware = {
  async onRequest({ request }) {
    try {
      const token = await CognitoAuth.getAuthorizationToken()
      if (token) {
        request.headers.set('Authorization', `Bearer ${token}`)
      }
    } catch (error) {
      console.error('Error fetching authorization token:', error)
    }

    return request
  },
}

export default authMiddleware
