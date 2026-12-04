export function useAuth() {
  const user = useState<any>('fabneon-admin-user', () => null)
  const loading = useState<boolean>('fabneon-admin-loading', () => false)

  const fetchUser = async () => {
    loading.value = true
    try {
      const headers = import.meta.server ? useRequestHeaders(['cookie']) : undefined
      const data = await $fetch<any>('/api/auth/me', { headers })
      user.value = data?.user || null
    } catch {
      user.value = null
    } finally {
      loading.value = false
    }
    return user.value
  }

  const login = async (identifier: string, password: string) => {
    const data = await $fetch<any>('/api/auth/login', {
      method: 'POST',
      body: { identifier, password },
    })
    user.value = data?.user || null
    return data
  }

  const logout = async () => {
    await $fetch('/api/auth/logout', { method: 'POST' }).catch(() => {})
    user.value = null
    await navigateTo('/admin/login')
  }

  const hasPermission = (perm: string | string[]) => {
    if (!user.value) return false
    if (user.value.is_super_admin) return true
    const list: string[] = user.value.permissions || []
    if (Array.isArray(perm)) return perm.some(p => list.includes(p))
    return list.includes(perm)
  }

  return { user, loading, fetchUser, login, logout, hasPermission }
}
