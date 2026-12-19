import { useEffect, useState } from 'react'

/**
 * Cache bust: a home-screen app can stay open in memory for days. On start, and each time it is
 * reopened, compare this build with the live one and reload if it changed. Waits while a pattern
 * is open (safe = false) so typed sizes aren't lost.
 */
export function useAutoUpdate(safe: boolean) {
  const [latest, setLatest] = useState<string | null>(null)

  useEffect(() => {
    if (import.meta.env.DEV) return
    const check = async () => {
      if (document.visibilityState !== 'visible') return
      try {
        const res = await fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' })
        const { build } = (await res.json()) as { build?: string }
        if (build && build !== __BUILD_ID__) setLatest(build)
      } catch {
        // offline: keep using this version
      }
    }
    void check()
    document.addEventListener('visibilitychange', check)
    return () => document.removeEventListener('visibilitychange', check)
  }, [])

  useEffect(() => {
    // Only try once per new version, so it can never loop.
    if (!latest || !safe || sessionStorage.getItem('updateTried') === latest) return
    sessionStorage.setItem('updateTried', latest)
    window.location.reload()
  }, [latest, safe])
}
