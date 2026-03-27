// ── App.jsx ───────────────────────────────────────────────────────────────────
// Root component: wraps context provider, sets up routes, renders layout shell.

import { Routes, Route, Navigate } from 'react-router-dom'
import { ApplicationProvider } from './context/ApplicationContext'
import { Sidebar, MobileNav } from './components/Sidebar'

// Lazy-loaded pages would be ideal for production, using direct imports for simplicity
import Dashboard      from './pages/Dashboard'
import Applications   from './pages/Applications'
import AddApplication from './pages/AddApplication'
import EditApplication from './pages/EditApplication'
import Analytics      from './pages/Analytics'
import Bookmarks      from './pages/Bookmarks'

export default function App() {
  return (
    <ApplicationProvider>
      {/* Layout shell */}
      <div className="flex min-h-screen bg-[#F5F5F5]">
        {/* Desktop sidebar */}
        <Sidebar />

        {/* Main content area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Mobile nav bar */}
          <MobileNav />

          <main className="flex-1">
            <Routes>
              <Route path="/"                       element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard"              element={<Dashboard />} />
              <Route path="/applications"           element={<Applications />} />
              <Route path="/applications/new"       element={<AddApplication />} />
              <Route path="/applications/:id"       element={<EditApplication />} />
              <Route path="/analytics"              element={<Analytics />} />
              <Route path="/bookmarks"              element={<Bookmarks />} />
              {/* Catch-all: redirect to dashboard */}
              <Route path="*"                       element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </ApplicationProvider>
  )
}
