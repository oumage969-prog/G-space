import { useEffect, useState, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { Search } from 'lucide-react'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Developers', path: '/developers' },
  { label: 'Apps', path: '/apps' },
  { label: 'About', path: '/about' },
  { label: 'Support', path: '/support' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out"
      style={{
        height: scrolled ? 64 : 80,
        backgroundColor: scrolled ? 'rgba(14,14,12,0.95)' : 'rgba(14,14,12,0.6)',
        backdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid #2a2a28' : '1px solid transparent',
      }}
    >
      <div className="max-w-content mx-auto h-full flex items-center justify-between" style={{ padding: '0 48px' }}>
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center rounded-full"
            style={{
              width: 32,
              height: 32,
              backgroundColor: '#a3e635',
            }}
          >
            <span className="font-display font-bold text-lg" style={{ color: '#0e0e0c', lineHeight: 1 }}>G</span>
          </div>
          <span
            className="font-display"
            style={{
              fontSize: 20,
              fontWeight: 400,
              letterSpacing: '-0.02em',
              color: '#fafaf9',
            }}
          >
            GAGASPACE
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `font-body transition-colors duration-200 ${isActive ? 'text-white' : 'text-[#a1a1aa] hover:text-white'}`
              }
              style={{
                fontSize: 16,
                letterSpacing: '-0.011em',
                lineHeight: 1.4,
                textDecoration: 'none',
              }}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <NavLink
            to="/search"
            className="transition-colors duration-200 text-[#a1a1aa] hover:text-white"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <Search size={20} />
          </NavLink>
          <NavLink
            to="/auth/callback"
            className="hidden sm:inline-block font-body transition-colors duration-200 text-[#a1a1aa] hover:text-white"
            style={{ fontSize: 16, letterSpacing: '-0.011em', textDecoration: 'none' }}
          >
            Sign In
          </NavLink>
          <NavLink
            to="/apps"
            className="font-body inline-flex items-center justify-center transition-all duration-200 hover:scale-[1.02]"
            style={{
              fontSize: 16,
              fontWeight: 500,
              backgroundColor: '#a3e635',
              color: '#0e0e0c',
              padding: '12px 24px',
              borderRadius: 100,
              textDecoration: 'none',
            }}
          >
            Get Started
          </NavLink>
        </div>
      </div>
    </nav>
  )
}
