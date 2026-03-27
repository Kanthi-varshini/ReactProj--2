// ── useApplications.js ──────────────────────────────────────────────────────
// Consumes ApplicationContext and exposes filtered/sorted data + actions.

import { useContext, useMemo } from 'react'
import { ApplicationContext } from '../context/ApplicationContext'
import { useDebounce } from './useDebounce'

export function useApplications() {
  const ctx = useContext(ApplicationContext)
  if (!ctx) throw new Error('useApplications must be used inside ApplicationProvider')

  const {
    applications,
    searchQuery,
    filters,
    sortBy,
    addApplication,
    updateApplication,
    deleteApplication,
    toggleBookmark,
    setSearchQuery,
    setFilters,
    setSortBy,
    loading,
  } = ctx

  const debouncedQuery = useDebounce(searchQuery, 300)

  const filtered = useMemo(() => {
    let list = [...applications]

    // Search
    if (debouncedQuery) {
      const q = debouncedQuery.toLowerCase()
      list = list.filter(
        (a) =>
          a.company.toLowerCase().includes(q) ||
          a.role.toLowerCase().includes(q)
      )
    }

    // Filter by status
    if (filters.status && filters.status !== 'All') {
      list = list.filter((a) => a.status === filters.status)
    }

    // Filter by platform
    if (filters.platform && filters.platform !== 'All') {
      list = list.filter((a) => a.platform === filters.platform)
    }

    // Filter by location
    if (filters.location && filters.location !== 'All') {
      list = list.filter((a) => a.location === filters.location)
    }

    // Sort
    if (sortBy === 'appliedDate') {
      list.sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate))
    } else if (sortBy === 'salary') {
      list.sort((a, b) => (b.salary || 0) - (a.salary || 0))
    } else if (sortBy === 'company') {
      list.sort((a, b) => a.company.localeCompare(b.company))
    }

    return list
  }, [applications, debouncedQuery, filters, sortBy])

  const bookmarked = useMemo(
    () => applications.filter((a) => a.bookmarked),
    [applications]
  )

  const getById = (id) => applications.find((a) => a.id === id)

  return {
    applications,
    filtered,
    bookmarked,
    getById,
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
  }
}
