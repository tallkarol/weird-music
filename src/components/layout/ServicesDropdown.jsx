import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const serviceItems = [
  { path: '/services/artist-management', label: 'Artist Management' },
  { path: '/services/event-management', label: 'Event Management' },
  { path: '/services/recording-studio-sessions', label: 'Recording Studio Sessions' },
]

export function ServicesDropdown() {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const timeoutRef = useRef(null)
  const dropdownRef = useRef(null)

  // Detect touch device
  useEffect(() => {
    const checkTouchDevice = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0)
    }
    checkTouchDevice()
  }, [])

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    setIsOpen(true)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false)
    }, 200) // Delay to allow moving mouse to dropdown
  }

  const handleToggle = (e) => {
    if (isTouchDevice) {
      e.preventDefault()
      setIsOpen(!isOpen)
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('touchstart', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [isOpen])

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const isActive = (path) => location.pathname === path
  const isServicesActive = location.pathname === '/services' || serviceItems.some(item => isActive(item.path))

  return (
    <div 
      ref={dropdownRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link
        to="/services"
        className={`flex items-center gap-1 text-xs font-medium transition-colors uppercase tracking-[0.05em] ${
          isServicesActive
            ? 'text-deep-wax-purple'
            : 'text-graphite-ink/80 hover:text-deep-wax-purple'
        }`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleToggle}
      >
        SERVICES
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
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
      </Link>

      {isOpen && (
        <>
          {/* Invisible bridge to prevent gap */}
          <div 
            className="absolute top-full left-0 right-0 h-1"
            onMouseEnter={handleMouseEnter}
          />
          <div
            className="absolute top-full left-0 mt-1 w-64 rounded-lg border border-gray-200/50 bg-white shadow-lg py-2 z-50"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {serviceItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-2 text-sm transition-colors ${
                  isActive(item.path)
                    ? 'bg-soft-lavender text-deep-wax-purple font-semibold'
                    : 'text-graphite-ink hover:bg-gray-100/50'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

