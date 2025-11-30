const baseUrl = process.env.NEXT_PUBLIC_REACT_APP_API_ROOT

export const clientConfig = {
  baseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
}
