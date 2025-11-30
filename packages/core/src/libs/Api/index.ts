'use client'

import { clientConfig } from '@kalpa-web/core/libs/Api/clientConfig'
import authMiddleware from '@kalpa-web/core/libs/Api/middleware/auth'
import debugMiddleware from '@kalpa-web/core/libs/Api/middleware/debug'
import createFetchClient from 'openapi-fetch'
import createClient from 'openapi-react-query'
// debug用
// import createClient from '@kalpa-web/core/libs/Api/openapi-react-query'

/** Options for each client instance */
// export interface ClientOptions extends Omit<RequestInit, "headers"> {
//   /** set the common root URL for all API requests */
//   baseUrl?: string;
//   /** custom fetch (defaults to globalThis.fetch) */
//   fetch?: (input: Request) => Promise<Response>;
//   /** custom Request (defaults to globalThis.Request) */
//   Request?: typeof Request;
//   /** global querySerializer */
//   querySerializer?: QuerySerializer<unknown> | QuerySerializerOptions;
//   /** global bodySerializer */
//   bodySerializer?: BodySerializer<unknown>;
//   headers?: HeadersOptions;
//   /** RequestInit extension object to pass as 2nd argument to fetch when supported (defaults to undefined) */
//   requestInitExt?: Record<string, unknown>;
// }
/**
 * Default fetch client instance
 */
const fetchClient = createFetchClient<ApiPaths>(clientConfig)
fetchClient.use(authMiddleware)
fetchClient.use(debugMiddleware)
/**
 * Default API client instance
 * For redirection support, use useApiClient() hook instead
 */
export const $api = createClient(fetchClient)

// Export the underlying fetch client for use in custom hooks
export { fetchClient }
