import { useState, useCallback } from 'react'

export function useToast() {
  const [toast, setToast] = useState({ message: '', show: false })

  const showToast = useCallback((message) => {
    setToast({ message, show: true })
    setTimeout(() => {
      setToast({ message: '', show: false })
    }, 2200)
  }, [])

  return { toast, showToast }
}

