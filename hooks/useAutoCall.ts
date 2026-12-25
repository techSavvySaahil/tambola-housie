import { useEffect } from 'react'

export function useAutoCall(active: boolean, onCall: () => void) {
  useEffect(() => {
    if (!active) return
    const timer = window.setInterval(onCall, 7_000)
    return () => window.clearInterval(timer)
  }, [active, onCall])
}
