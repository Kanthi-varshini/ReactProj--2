// ── Filters.jsx ──────────────────────────────────────────────────────────────
import { useApplications } from '../hooks/useApplications'
import { PLATFORMS, STATUSES, LOCATIONS } from '../utils/helpers'

function FilterSelect({ label, value, onChange, options, testId }) {
  return (
    <div className="flex flex-col gap-1">
      <label
        className="text-[10px] font-semibold text-neutral-500 uppercase tracking-widest"
        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
      >
        {label}
      </label>
      <select
        data-testid={testId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ fontFamily: 'IBM Plex Sans, sans-serif', borderRadius: 0 }}
        className="text-sm border border-neutral-300 bg-white py-1.5 px-2 outline-none focus:border-[#002FA7] transition-colors min-w-[120px]"
      >
        <option value="All">All</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )
}

function SortSelect({ value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label
        className="text-[10px] font-semibold text-neutral-500 uppercase tracking-widest"
        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
      >
        Sort By
      </label>
      <select
        data-testid="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ fontFamily: 'IBM Plex Sans, sans-serif', borderRadius: 0 }}
        className="text-sm border border-neutral-300 bg-white py-1.5 px-2 outline-none focus:border-[#002FA7] transition-colors min-w-[130px]"
      >
        <option value="appliedDate">Applied Date</option>
        <option value="salary">Salary</option>
        <option value="company">Company A–Z</option>
      </select>
    </div>
  )
}

export function Filters() {
  const { filters, setFilters, sortBy, setSortBy } = useApplications()

  const update = (key) => (val) => setFilters((f) => ({ ...f, [key]: val }))

  return (
    <div className="flex flex-wrap gap-4 items-end">
      <FilterSelect
        label="Status"
        value={filters.status}
        onChange={update('status')}
        options={STATUSES}
        testId="filter-status"
      />
      <FilterSelect
        label="Platform"
        value={filters.platform}
        onChange={update('platform')}
        options={PLATFORMS}
        testId="filter-platform"
      />
      <FilterSelect
        label="Location"
        value={filters.location}
        onChange={update('location')}
        options={LOCATIONS}
        testId="filter-location"
      />
      <SortSelect value={sortBy} onChange={setSortBy} />
    </div>
  )
}
