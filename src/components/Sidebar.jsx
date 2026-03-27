// ── Sidebar.jsx ──────────────────────────────────────────────────────────────
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, BriefcaseBusiness, PlusCircle,
  BarChart2, Bookmark, X, Menu
} from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV = [
  { to: '/dashboard',    icon: LayoutDashboard,   label: 'Dashboard'     },
  { to: '/applications', icon: BriefcaseBusiness, label: 'Applications'  },
  { to: '/applications/new', icon: PlusCircle,    label: 'Add New'       },
  { to: '/analytics',   icon: BarChart2,           label: 'Analytics'    },
  { to: '/bookmarks',   icon: Bookmark,            label: 'Bookmarks'    },
]

function NavItem({ to, icon: Icon, label, onClick }) {
  return (
    <NavLink
      to={to}
      end={to === '/applications'}
      onClick={onClick}
      data-testid={`nav-${label.toLowerCase().replace(' ', '-')}`}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 text-sm font-medium border-l-2 transition-colors
         ${isActive
           ? 'border-[#002FA7] text-[#002FA7] bg-blue-50'
           : 'border-transparent text-neutral-600 hover:text-[#002FA7] hover:bg-neutral-100'
         }`
      }
    >
      <Icon size={17} strokeWidth={2} />
      <span style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>{label}</span>
    </NavLink>
  )
}

// ── Desktop sidebar ───────────────────────────────────────────────────────────
export function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-56 border-r border-neutral-200 bg-white min-h-screen shrink-0">
      <div className="px-4 py-5 border-b border-neutral-200">
        <span className="text-[#002FA7] font-bold text-lg" style={{ fontFamily: 'Outfit, sans-serif' }}>
          Job<span className="text-neutral-900">Tracker</span>
        </span>
      </div>
      <nav className="mt-2 flex flex-col gap-0.5">
        {NAV.map((n) => <NavItem key={n.to} {...n} />)}
      </nav>
    </aside>
  )
}

// ── Mobile drawer ─────────────────────────────────────────────────────────────
export function MobileNav() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-neutral-200 bg-white sticky top-0 z-40">
        <span className="text-[#002FA7] font-bold text-base" style={{ fontFamily: 'Outfit, sans-serif' }}>
          Job<span className="text-neutral-900">Tracker</span>
        </span>
        <button
          onClick={() => setOpen(true)}
          data-testid="mobile-menu-btn"
          className="p-1 text-neutral-700"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black z-50"
            />
            <motion.aside
              key="drawer"
              initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }}
              transition={{ type: 'tween', duration: 0.22 }}
              className="fixed top-0 left-0 bottom-0 w-56 bg-white border-r border-neutral-200 z-50 flex flex-col"
            >
              <div className="flex items-center justify-between px-4 py-5 border-b border-neutral-200">
                <span className="text-[#002FA7] font-bold text-lg" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Job<span className="text-neutral-900">Tracker</span>
                </span>
                <button onClick={() => setOpen(false)} aria-label="Close"><X size={18} /></button>
              </div>
              <nav className="mt-2 flex flex-col gap-0.5">
                {NAV.map((n) => <NavItem key={n.to} {...n} onClick={() => setOpen(false)} />)}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
