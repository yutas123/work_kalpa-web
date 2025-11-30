import { useUnmount } from '@kalpa-web/core/hooks/useUnmount'
import throttle from 'lodash.throttle'
import { useMemo } from 'react'

type ThrottleOptions = {
  leading?: boolean
  trailing?: boolean
}

type ControlFunctions = {
  cancel: () => void
  flush: () => void
  isPending: () => boolean
}

export type ThrottledState<T extends (...args: any) => ReturnType<T>> = ((
  ...args: Parameters<T>
) => ReturnType<T> | undefined) &
  ControlFunctions

export function useThrottleCallback<T extends (...args: any) => ReturnType<T>>(
  func: T,
  delay = 500,
  options?: ThrottleOptions
): ThrottledState<T> {
  const throttled = useMemo(() => {
    const throttleInstance = throttle(func, delay, options)

    const wrappedFunc: ThrottledState<T> = (...args: Parameters<T>) => {
      return throttleInstance(...args)
    }

    wrappedFunc.cancel = () => {
      throttleInstance.cancel()
    }

    wrappedFunc.isPending = () => {
      const calls = (throttleInstance as any).calls
      return calls && calls.length > 0
    }

    wrappedFunc.flush = () => {
      return throttleInstance.flush()
    }

    return wrappedFunc
  }, [func, delay, options])

  useUnmount(() => {
    throttled.cancel()
  })

  return throttled
}
