'use client'

import ErrorPage from '@kalpa-web/ui/web/Error'

export default function Error({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return <ErrorPage errorCode={error.message} reset={reset} />
}
