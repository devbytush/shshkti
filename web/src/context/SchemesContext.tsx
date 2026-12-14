import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { SchemeRecord } from '../types'

interface SchemesContextValue {
  schemes: SchemeRecord[]
  loading: boolean
  error: string | null
  savedIds: string[]
  savedSchemes: SchemeRecord[]
  toggleSave: (id: string) => void
  checkedDocs: Record<string, boolean>
  toggleDoc: (schemeId: string, docText: string) => void
  stats: {
    total: number
    active: number
    womenOnly: number
    statesCount: number
    discontinuedCount: number
  }
  categoryCounts: Record<string, number>
  statesList: { name: string; count: number }[]
  popularTags: { name: string; count: number }[]
}

const SchemesContext = createContext<SchemesContextValue | null>(null)

export function SchemesProvider({ children }: { children: ReactNode }) {
  const [schemes, setSchemes] = useState<SchemeRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('shshkti_saved_ids') || '[]')
    } catch {
      return []
    }
  })

  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem('shshkti_checked_docs') || '{}')
    } catch {
      return {}
    }
  })

  useEffect(() => {
    fetch('/data/shshkti_schemes.json')
      .then((res) => {
        if (!res.ok) throw new Error('Unable to load schemes dataset')
        return res.json()
      })
      .then((data: SchemeRecord[]) => {
        setSchemes(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message || 'Failed to load data')
        setLoading(false)
      })
  }, [])

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      try {
        localStorage.setItem('shshkti_saved_ids', JSON.stringify(next))
      } catch {
        // ignore storage quota
      }
      return next
    })
  }

  const toggleDoc = (schemeId: string, docText: string) => {
    const key = `${schemeId}::${docText}`
    setCheckedDocs((prev) => {
      const next = { ...prev, [key]: !prev[key] }
      try {
        localStorage.setItem('shshkti_checked_docs', JSON.stringify(next))
      } catch {
        // ignore storage quota
      }
      return next
    })
  }

  const computed = useMemo(() => {
    const catMap: Record<string, number> = {}
    const stateMap: Record<string, number> = {}
    const tagMap: Record<string, number> = {}
    let womenOnly = 0
    let discontinuedCount = 0

    for (const s of schemes) {
      catMap[s.category] = (catMap[s.category] || 0) + 1
      stateMap[s.state] = (stateMap[s.state] || 0) + 1
      if (s.target_gender === 'Women & Girls Only') womenOnly++
      if (s.is_discontinued) discontinuedCount++
      for (const t of s.tags) {
        if (t !== 'Discontinued') {
          tagMap[t] = (tagMap[t] || 0) + 1
        }
      }
    }

    const statesList = Object.entries(stateMap)
      .sort((a, b) => {
        if (a[0] === 'All India') return -1
        if (b[0] === 'All India') return 1
        return a[0].localeCompare(b[0])
      })
      .map(([name, count]) => ({ name, count }))

    const popularTags = Object.entries(tagMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([name, count]) => ({ name, count }))

    const savedSchemes = schemes.filter((s) => savedIds.includes(s.id))

    return {
      savedSchemes,
      categoryCounts: catMap,
      statesList,
      popularTags,
      stats: {
        total: schemes.length,
        active: schemes.length - discontinuedCount,
        womenOnly,
        statesCount: Object.keys(stateMap).filter((k) => k !== 'All India').length,
        discontinuedCount,
      },
    }
  }, [schemes, savedIds])

  return (
    <SchemesContext.Provider
      value={{
        schemes,
        loading,
        error,
        savedIds,
        toggleSave,
        checkedDocs,
        toggleDoc,
        ...computed,
      }}
    >
      {children}
    </SchemesContext.Provider>
  )
}

export function useSchemes() {
  const ctx = useContext(SchemesContext)
  if (!ctx) throw new Error('useSchemes must be used within SchemesProvider')
  return ctx
}
