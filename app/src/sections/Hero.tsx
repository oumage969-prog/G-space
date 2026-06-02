import { useEffect, useState } from 'react'
import IconCylinder from './IconCylinder'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)
  const [scrollIndicatorVisible, setScrollIndicatorVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setScrollIndicatorVisible(false)
      } else {
        setScrollIndicatorVisible(true)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToFeatured = () => {
    const el = document.getElementById('featured')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        backgroundColor: '#0e0e0c',
        overflow: 'hidden',
      }}
    >
      {/* Loading State */}
      {!loaded && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0e0e0c',
          }}
        >
          <span
            className="font-display font-bold animate-pulse-g"
            style={{ fontSize: 48, color: '#a3e635' }}
          >
            G
          </span>
        </div>
      )}

      {/* 3D Canvas Layer */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <IconCylinder />
      </div>

      {/* Overlay Text Layer */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          pointerEvents: 'none',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '0 0 120px 48px',
        }}
      >
        <div style={{ maxWidth: 600 }}>
          <p
            className="font-body"
            style={{
              fontSize: 12,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#a3e635',
              marginBottom: 24,
            }}
          >
            YOUR DIGITAL UNIVERSE
          </p>
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(48px, 5vw, 72px)',
              fontWeight: 400,
              letterSpacing: '-0.04em',
              lineHeight: 1.05,
              color: '#fafaf9',
              marginBottom: 24,
              textTransform: 'uppercase',
            }}
          >
            <span className="g-char">G</span>AGASPACE
          </h1>
          <p
            className="font-body"
            style={{
              fontSize: 20,
              fontWeight: 400,
              letterSpacing: '-0.014em',
              lineHeight: 1.6,
              color: '#d4d4d8',
              maxWidth: 480,
              marginBottom: 40,
            }}
          >
            Discover, create, and launch the next generation of apps.
          </p>
          <div className="flex flex-wrap gap-4" style={{ pointerEvents: 'auto' }}>
            <button
              onClick={scrollToFeatured}
              className="font-body transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                fontSize: 16,
                fontWeight: 500,
                backgroundColor: '#a3e635',
                color: '#0e0e0c',
                padding: '16px 32px',
                borderRadius: 100,
                border: 'none',
                cursor: 'pointer',
                lineHeight: 1,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#bef264')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#a3e635')}
            >
              Explore Apps
            </button>
            <button
              className="font-body transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                fontSize: 16,
                fontWeight: 500,
                backgroundColor: 'transparent',
                color: '#fafaf9',
                padding: '16px 32px',
                borderRadius: 100,
                border: '1px solid #2a2a28',
                cursor: 'pointer',
                lineHeight: 1,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#a1a1aa')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#2a2a28')}
            >
              Become a Developer
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: scrollIndicatorVisible ? 1 : 0,
          transition: 'opacity 0.5s ease',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            width: 1,
            height: 40,
            backgroundColor: '#a1a1aa',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            className="animate-scroll-dot"
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: '#a3e635',
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              top: 0,
            }}
          />
        </div>
      </div>
    </section>
  )
}
