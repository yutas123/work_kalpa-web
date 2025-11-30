const IsApp = () => {
  if (typeof window === 'undefined') return false
  const ua = window.navigator.userAgent
  return ua.toLowerCase().includes('kalpawebview')
  // return true
}

export default IsApp
