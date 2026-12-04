export interface ToastItem {
  id: number
  type: 'success' | 'error' | 'info'
  message: string
}

export function useToast() {
  const toasts = useState<ToastItem[]>('fabneon-toasts', () => [])

  const add = (type: ToastItem['type'], message: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000)
    toasts.value.push({ id, type, message })
    if (import.meta.client) {
      setTimeout(() => {
        toasts.value = toasts.value.filter(t => t.id !== id)
      }, 4500)
    }
  }

  return {
    toasts,
    success: (msg: string) => add('success', msg),
    error: (msg: string) => add('error', msg),
    info: (msg: string) => add('info', msg),
    remove: (id: number) => {
      toasts.value = toasts.value.filter(t => t.id !== id)
    },
  }
}
