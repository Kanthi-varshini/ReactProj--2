// ── ApplicationForm.jsx ──────────────────────────────────────────────────────
// Reusable form used by both AddApplication and EditApplication pages.
// Uses react-hook-form + zod for validation.

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { PLATFORMS, STATUSES, LOCATIONS } from '../utils/helpers'

// ── Zod validation schema ─────────────────────────────────────────────────────
const schema = z.object({
  company:       z.string().min(1, 'Company is required'),
  role:          z.string().min(1, 'Role is required'),
  location:      z.string().optional(),
  salary:        z.coerce.number().nonnegative().optional().or(z.literal('')),
  platform:      z.string().optional(),
  status:        z.enum(['Applied', 'Interview', 'Offer', 'Rejected']),
  appliedDate:   z.string().optional(),
  interviewDate: z.string().optional(),
  notes:         z.string().optional(),
  domain:        z.string().optional(),
})

// ── Field components ──────────────────────────────────────────────────────────
function Field({ label, error, children, required }) {
  return (
    <div className="flex flex-col gap-1">
      <label
        className="text-[10px] font-semibold text-neutral-500 uppercase tracking-widest"
        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
      >
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-red-500" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass =
  'w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#002FA7] transition-colors bg-white'
const inputStyle = { fontFamily: 'IBM Plex Sans, sans-serif', borderRadius: 0 }

export function ApplicationForm({ defaultValues, onSubmit, loading }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      status: 'Applied',
      ...defaultValues,
    },
  })

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5"
      data-testid="application-form"
      noValidate
    >
      {/* Row 1: Company + Role */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Company" required error={errors.company?.message}>
          <input
            {...register('company')}
            data-testid="input-company"
            placeholder="e.g. Google"
            className={inputClass}
            style={inputStyle}
          />
        </Field>
        <Field label="Role" required error={errors.role?.message}>
          <input
            {...register('role')}
            data-testid="input-role"
            placeholder="e.g. Frontend Developer"
            className={inputClass}
            style={inputStyle}
          />
        </Field>
      </div>

      {/* Row 2: Location + Salary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Location" error={errors.location?.message}>
          <select {...register('location')} data-testid="input-location" className={inputClass} style={inputStyle}>
            <option value="">Select…</option>
            {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </Field>
        <Field label="Salary (₹ per year)" error={errors.salary?.message}>
          <input
            {...register('salary')}
            data-testid="input-salary"
            type="number"
            placeholder="e.g. 1200000"
            className={inputClass}
            style={{ ...inputStyle, fontFamily: 'IBM Plex Mono, monospace' }}
          />
        </Field>
      </div>

      {/* Row 3: Platform + Status */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Platform" error={errors.platform?.message}>
          <select {...register('platform')} data-testid="input-platform" className={inputClass} style={inputStyle}>
            <option value="">Select…</option>
            {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </Field>
        <Field label="Status" required error={errors.status?.message}>
          <select {...register('status')} data-testid="input-status" className={inputClass} style={inputStyle}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </Field>
      </div>

      {/* Row 4: Applied Date + Interview Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Applied Date" error={errors.appliedDate?.message}>
          <input
            {...register('appliedDate')}
            data-testid="input-appliedDate"
            type="date"
            className={inputClass}
            style={{ ...inputStyle, fontFamily: 'IBM Plex Mono, monospace' }}
          />
        </Field>
        <Field label="Interview Date" error={errors.interviewDate?.message}>
          <input
            {...register('interviewDate')}
            data-testid="input-interviewDate"
            type="date"
            className={inputClass}
            style={{ ...inputStyle, fontFamily: 'IBM Plex Mono, monospace' }}
          />
        </Field>
      </div>

      {/* Company domain (for logo) */}
      <Field label="Company Domain (for logo)" error={errors.domain?.message}>
        <input
          {...register('domain')}
          data-testid="input-domain"
          placeholder="e.g. google.com"
          className={inputClass}
          style={{ ...inputStyle, fontFamily: 'IBM Plex Mono, monospace' }}
        />
      </Field>

      {/* Notes */}
      <Field label="Notes" error={errors.notes?.message}>
        <textarea
          {...register('notes')}
          data-testid="input-notes"
          rows={3}
          placeholder="Any notes about this application…"
          className={inputClass}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
      </Field>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        data-testid="btn-submit"
        className="bg-[#002FA7] text-white text-sm font-semibold px-6 py-3 hover:bg-blue-800 transition-colors disabled:opacity-50"
        style={{ fontFamily: 'IBM Plex Sans, sans-serif', borderRadius: 0 }}
      >
        {loading ? 'Saving…' : 'Save Application'}
      </button>
    </form>
  )
}
