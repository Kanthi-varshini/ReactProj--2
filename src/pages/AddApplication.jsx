// ── AddApplication.jsx ────────────────────────────────────────────────────────
// /applications/new — Form to add a new application.

import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { useApplications } from '../hooks/useApplications'
import { ApplicationForm } from '../components/ApplicationForm'

export default function AddApplication() {
  const navigate = useNavigate()
  const { addApplication } = useApplications()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(data) {
    setLoading(true)
    try {
      addApplication(data)
      navigate('/applications')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Breadcrumb */}
      <Link
        to="/applications"
        className="flex items-center gap-1 text-sm text-neutral-500 hover:text-[#002FA7] mb-6 transition-colors"
        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
      >
        <ChevronLeft size={15} /> Back to Applications
      </Link>

      <h1 className="text-2xl font-bold text-neutral-900 mb-6" style={{ fontFamily: 'Outfit, sans-serif' }}>
        Add Application
      </h1>

      <div className="bg-white border border-neutral-200 p-6">
        <ApplicationForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  )
}
