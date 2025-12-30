import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const mainNavItems = [
  { path: '/events', label: 'Events' },
  { path: '/artists', label: 'Artists' },
  { path: '/studios', label: 'WM Studios' },
  { path: '/sweetheart-productions', label: 'Sweetheart Productions' },
]

const serviceItems = [
  { path: '/services/artist-management', label: 'Artist Management' },
  { path: '/services/event-management', label: 'Event Management' },
  { path: '/services/recording-studio-sessions', label: 'Recording Studio Sessions' },
]

// Media sub-items (excluding /media itself since it's the top level)
const mediaSubItems = [
  { path: '/photos', label: 'Photos' },
  { path: '/blog', label: 'Blog' },
  { path: '/live-streams', label: 'Live Streams' },
]

export default function MobileNav({ isOpen, onClose }) {
  const location = useLocation()
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mediaOpen, setMediaOpen] = useState(false)

  // Lock body scroll when nav is open
  useEffect(() => {
    if (isOpen) {
      // Save current scroll position
      const scrollY = window.scrollY
      // Lock body scroll
      document.body.style.position = 'fixed'
      document.body.style.top = `-${scrollY}px`
      document.body.style.width = '100%'
      document.body.style.overflow = 'hidden'
      
      return () => {
        // Restore scroll position when nav closes
        document.body.style.position = ''
        document.body.style.top = ''
        document.body.style.width = ''
        document.body.style.overflow = ''
        window.scrollTo(0, scrollY)
      }
    }
  }, [isOpen])

  // Auto-expand sections if on a sub-page
  useEffect(() => {
    if (serviceItems.some(item => location.pathname === item.path)) {
      setServicesOpen(true)
    }
    if (mediaSubItems.some(item => location.pathname === item.path)) {
      setMediaOpen(true)
    }
  }, [location.pathname])

  const isActive = (path) => location.pathname === path

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
          
          {/* Menu */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 w-80 bg-white border-l border-gray-200 shadow-xl z-50"
            style={{ height: '100dvh', maxHeight: '100dvh' }}
          >
            {/* Scrollable content area */}
            <div className="overflow-y-auto overscroll-contain pb-24" style={{ height: '100%' }}>
              <div className="p-6 space-y-6">
                {/* Logo and Close button */}
                <div className="flex items-center justify-between">
                  <Link 
                    to="/" 
                    onClick={onClose} 
                    className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                  >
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
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Close menu"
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
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Nav links */}
                <nav className="space-y-1">
                  {mainNavItems.slice(0, 2).map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={`block px-4 py-3 rounded-lg transition-colors ${
                        isActive(item.path)
                          ? 'bg-soft-lavender text-deep-wax-purple font-semibold'
                          : 'text-graphite-ink hover:bg-gray-100'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  
                  {/* Services expandable section */}
                  <div>
                    <button
                      onClick={() => setServicesOpen(!servicesOpen)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                        location.pathname === '/services' || serviceItems.some(item => isActive(item.path))
                          ? 'bg-soft-lavender text-deep-wax-purple font-semibold'
                          : 'text-graphite-ink hover:bg-gray-100'
                      }`}
                    >
                      <span>Services</span>
                      <svg
                        className={`w-5 h-5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-4 space-y-1">
                            <Link
                              to="/services"
                              onClick={onClose}
                              className={`block px-4 py-2 rounded-lg transition-colors text-sm ${
                                isActive('/services')
                                  ? 'bg-soft-lavender/50 text-deep-wax-purple font-semibold'
                                  : 'text-graphite-ink hover:bg-gray-100'
                              }`}
                            >
                              Overview
                            </Link>
                            {serviceItems.map((item) => (
                              <Link
                                key={item.path}
                                to={item.path}
                                onClick={onClose}
                                className={`block px-4 py-2 rounded-lg transition-colors text-sm ${
                                  isActive(item.path)
                                    ? 'bg-soft-lavender/50 text-deep-wax-purple font-semibold'
                                    : 'text-graphite-ink hover:bg-gray-100'
                                }`}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {mainNavItems.slice(2).map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={`block px-4 py-3 rounded-lg transition-colors ${
                        isActive(item.path)
                          ? 'bg-soft-lavender text-deep-wax-purple font-semibold'
                          : 'text-graphite-ink hover:bg-gray-100'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  
                  {/* Media expandable section */}
                  <div>
                    <button
                      onClick={() => setMediaOpen(!mediaOpen)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                        location.pathname === '/media' || mediaSubItems.some(item => isActive(item.path))
                          ? 'bg-soft-lavender text-deep-wax-purple font-semibold'
                          : 'text-graphite-ink hover:bg-gray-100'
                      }`}
                    >
                      <span>Media</span>
                      <svg
                        className={`w-5 h-5 transition-transform ${mediaOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    <AnimatePresence>
                      {mediaOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-4 space-y-1">
                            <Link
                              to="/media"
                              onClick={onClose}
                              className={`block px-4 py-2 rounded-lg transition-colors text-sm ${
                                isActive('/media')
                                  ? 'bg-soft-lavender/50 text-deep-wax-purple font-semibold'
                                  : 'text-graphite-ink hover:bg-gray-100'
                              }`}
                            >
                              Overview
                            </Link>
                            {mediaSubItems.map((item) => (
                              <Link
                                key={item.path}
                                to={item.path}
                                onClick={onClose}
                                className={`block px-4 py-2 rounded-lg transition-colors text-sm ${
                                  isActive(item.path)
                                    ? 'bg-soft-lavender/50 text-deep-wax-purple font-semibold'
                                    : 'text-graphite-ink hover:bg-gray-100'
                                }`}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <Link
                    to="/contact"
                    onClick={onClose}
                    className={`block px-4 py-3 rounded-lg transition-colors ${
                      isActive('/contact')
                        ? 'bg-soft-lavender text-deep-wax-purple font-semibold'
                        : 'text-graphite-ink hover:bg-gray-100'
                    }`}
                  >
                    Contact
                  </Link>
                </nav>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
