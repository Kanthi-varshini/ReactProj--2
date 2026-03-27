// ── StatusBadge.jsx ──────────────────────────────────────────────────────────
import { STATUS_STYLES } from '../utils/helpers'

export function StatusBadge({ status, size = 'sm' }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES['Applied']
  const padding = size === 'sm' ? '2px 8px' : '4px 12px'
  return (
    <span
      style={{
        background: style.bg,
        color: style.text,
        border: `1px solid ${style.border}`,
        padding,
        fontFamily: 'IBM Plex Mono, monospace',
        fontSize: size === 'sm' ? '11px' : '12px',
        fontWeight: 600,
        letterSpacing: '0.04em',
        borderRadius: 0,
        display: 'inline-block',
        lineHeight: 1.6,
        textTransform: 'uppercase',
      }}
    >
      {status}
    </span>
  )
}
