// ── ApplicationContext.jsx ───────────────────────────────────────────────────
// Global state for all job applications. Uses useLocalStorage for persistence.

import { createContext, useState, useEffect, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { fetchSampleApplications } from '../services/api'
import { uid } from '../utils/helpers'

export const ApplicationContext = createContext(null)

export function ApplicationProvider({ children }) {
  const [applications, setApplications] = useLocalStorage('jt_applications', [])
  const [searchQuery, setSearchQuery]   = useState('')
  const [filters, setFilters]           = useState({ status: 'All', platform: 'All', location: 'All' })
  const [sortBy, setSortBy]             = useState('appliedDate')
  const [loading, setLoading]           = useState(false)

  // Seed with sample data on first load
  useEffect(() => {
    if (applications.length === 0) {
      setLoading(true)
      fetchSampleApplications()
        .then((data) => setApplications(data))
        .catch(() => {})
        .finally(() => setLoading(false))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const addApplication = useCallback((formData) => {
    const newApp = { ...formData, id: uid(), bookmarked: false }
    setApplications((prev) => [newApp, ...prev])
    return newApp
  }, [setApplications])

  const updateApplication = useCallback((id, updates) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updates } : a))
    )
  }, [setApplications])

  const deleteApplication = useCallback((id) => {
    setApplications((prev) => prev.filter((a) => a.id !== id))
  }, [setApplications])

  const toggleBookmark = useCallback((id) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, bookmarked: !a.bookmarked } : a))
    )
  }, [setApplications])

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        searchQuery,
        filters,
        sortBy,
        loading,
        addApplication,
        updateApplication,
        deleteApplication,
        toggleBookmark,
        setSearchQuery,
        setFilters,
        setSortBy,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  )
}
