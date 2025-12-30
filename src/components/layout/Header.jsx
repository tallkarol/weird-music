import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import MobileNav from './MobileNav'
import { ServicesDropdown } from './ServicesDropdown'
import { MediaDropdown } from './MediaDropdown'

const mainNavItems = [
  { path: '/events', label: 'Events' },
  { path: '/artists', label: 'Artists' },
  { path: '/studios', label: 'WM Studios' },
  { path: '/sweetheart-productions', label: 'Sweetheart Productions' },
]

export default function Header() {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  return (
    <>
      <header className="border-b border-gray-200/50 bg-white/90 backdrop-blur-sm sticky top-0 z-40">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 sm:px-6 lg:px-8">
          {/* Logo + wordmark */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img 
              src="/wm-wax-seal-icon.png" 
              alt="Weird Music" 
              className="h-10 w-10"
            />
            <div className="leading-tight">
              <div className="text-2xl font-bold text-deep-wax-purple font-display">
                Weird Music
              </div>
            </div>
          </Link>

          {/* Desktop Nav links */}
          <div className="hidden items-center gap-6 text-xs font-medium text-graphite-ink/80 sm:flex">
            {mainNavItems.slice(0, 2).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`uppercase tracking-[0.05em] transition-colors ${
                  isActive(item.path)
                    ? 'text-deep-wax-purple'
                    : 'hover:text-deep-wax-purple'
                }`}
              >
                {item.label.toUpperCase()}
              </Link>
            ))}
            <ServicesDropdown />
            {mainNavItems.slice(2).map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`uppercase tracking-[0.05em] transition-colors ${
                  isActive(item.path)
                    ? 'text-deep-wax-purple'
                    : 'hover:text-deep-wax-purple'
                }`}
              >
                {item.label.toUpperCase()}
              </Link>
            ))}
            <MediaDropdown />
            <Link
              to="/contact"
              className={`uppercase tracking-[0.05em] transition-colors ${
                isActive('/contact')
                  ? 'text-deep-wax-purple'
                  : 'hover:text-deep-wax-purple'
              }`}
            >
              CONTACT
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="sm:hidden p-2 hover:bg-gray-100/50 rounded-lg transition-colors"
            aria-label="Open menu"
          >
            <svg
              className="w-6 h-6 text-graphite-ink"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </nav>
      </header>
      <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  )
}
