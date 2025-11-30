import Cookies from 'js-cookie'
import { useState } from 'react'

export default function useCookie(
  key: string,
  initialValue: string
): [string, (value: string) => void] {
  const [item, setInnerValue] = useState(() => {
    if (Cookies.get(key) === undefined) {
      Cookies.set(key, initialValue)
      return initialValue
    }

    return Cookies.get(key) || initialValue
  })

  const setValue = (value: string) => {
    setInnerValue(value)
    Cookies.set(key, value)
  }

  return [item, setValue]
}
