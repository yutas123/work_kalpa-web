import {
  useThrottleCallback,
  type ThrottledState,
} from '@kalpa-web/core/hooks/useThrottleCallback'
import { useEffect, useMemo, useRef, useState } from 'react'

type UseThrottleValueOptions<T> = {
  leading?: boolean
  trailing?: boolean
  equalityFn?: (left: T, right: T) => boolean
}

export function useThrottleValue<T>(
  value: T | (() => T),
  delay: number,
  options?: UseThrottleValueOptions<T>
): [T, ThrottledState<(value: T) => void>] {
  const unwrappedValue =
    typeof value === 'function' ? (value as () => T)() : value

  const eq = options?.equalityFn ?? ((left: T, right: T) => left === right)

  const throttleOptions = useMemo(() => {
    return {
      leading: options?.leading ?? true,
      trailing: options?.trailing ?? true,
    }
  }, [options?.leading, options?.trailing])

  const [throttledValue, setThrottledValue] = useState<T>(unwrappedValue)
  const previousValueRef = useRef<T>(unwrappedValue)

  const updateThrottledValue = useThrottleCallback(
    setThrottledValue,
    delay,
    throttleOptions
  )

  useEffect(() => {
    if (!eq(previousValueRef.current, unwrappedValue)) {
      updateThrottledValue(unwrappedValue)
      previousValueRef.current = unwrappedValue
    }
  }, [unwrappedValue, eq, updateThrottledValue])

  return [throttledValue, updateThrottledValue]
}
