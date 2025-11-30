'use client' // Error components must be Client Components

import ErrorPage from '@kalpa-web/ui/cms/Error'

export default function Error({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return <ErrorPage errorCode={error.message} reset={reset} />
}
