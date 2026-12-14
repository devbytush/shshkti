import { useState, type ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Bookmark, Menu, X } from 'lucide-react'
import { useSchemes } from '../context/SchemesContext'

const NAV_LINKS = [
  { to: '/', label: 'Overview', end: true },
  { to: '/schemes', label: 'Directory', end: false },
  { to: '/categories', label: 'Categories & States', end: false },
  { to: '/discontinued', label: 'Discontinued', end: false },
]

export function Layout({ children }: { children: ReactNode }) {
  const { savedIds, stats } = useSchemes()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F0D8] text-[#142A24]">
      {/* Minimalist Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#142A24]/12 bg-[#F5F0D8]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#142A24] text-[#D7E58C]">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 2.5C9.5 6 8.5 9 8.5 11.5C8.5 14 10 15.8 12 16.5C14 15.8 15.5 14 15.5 11.5C15.5 9 14.5 6 12 2.5Z"
                  fill="currentColor"
                />
                <path
                  d="M4.2 8.5C4 12.2 5.8 15.2 9.4 16.5C7.6 14 7.3 11.3 8.1 8.8C6.6 8.3 5.2 8.2 4.2 8.5Z"
                  fill="#A4BD78"
                />
                <path
                  d="M19.8 8.5C20 12.2 18.2 15.2 14.6 16.5C16.4 14 16.7 11.3 15.9 8.8C17.4 8.3 18.8 8.2 19.8 8.5Z"
                  fill="#A4BD78"
                />
              </svg>
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-[#142A24]">
              Shshkti
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-[#142A24]/8 font-semibold text-[#142A24]'
                      : 'text-[#285747] hover:bg-[#142A24]/5 hover:text-[#142A24]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <NavLink
              to="/saved"
              className={({ isActive }) =>
                `inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium ${
                  isActive
                    ? 'border-[#142A24] bg-[#142A24] text-[#F5F0D8]'
                    : 'border-[#142A24]/18 bg-[#FCFBF4] text-[#142A24] hover:border-[#285747]'
                }`
              }
            >
              <Bookmark className="h-3.5 w-3.5 text-[#285747]" aria-hidden="true" />
              <span>Saved</span>
              {savedIds.length > 0 && (
                <span className="rounded-full bg-[#D7E58C] px-1.5 py-0.5 text-[11px] font-bold text-[#142A24]">
                  {savedIds.length}
                </span>
              )}
            </NavLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#142A24]/18 bg-[#FCFBF4] text-[#142A24] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#142A24]/10 bg-[#FCFBF4] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-[#142A24] text-[#F5F0D8]'
                        : 'text-[#285747] hover:bg-[#ECE6CC]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#142A24]/12 bg-[#ECE6CC]/60">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-[#285747] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <span className="font-display text-sm font-semibold text-[#142A24]">Shshkti</span>
            <span className="mx-2 text-[#56836A]">·</span>
            <span>
              {stats.total} Indian schemes &amp; scholarships compiled from Vikaspedia, NSP,
              State WCD portals, Stand-Up India &amp; Buddy4Study.
            </span>
          </div>
          <div className="flex items-center gap-4 font-medium">
            <Link to="/schemes" className="hover:text-[#142A24] hover:underline">
              Directory
            </Link>
            <Link to="/categories" className="hover:text-[#142A24] hover:underline">
              States
            </Link>
            <Link to="/discontinued" className="hover:text-[#142A24] hover:underline">
              Discontinued Archive
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
