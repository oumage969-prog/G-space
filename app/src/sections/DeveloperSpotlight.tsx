import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const developers = [
  {
    name: 'Nova Studio',
    role: 'AI-Powered Design Tools',
    bio: 'Nova Studio builds intelligent design tools that augment human creativity with machine learning.',
    avatar: '/images/dev-avatar-1.jpg',
    screenshot: '/images/dev-screenshot-1.jpg',
    featured: true,
  },
  {
    name: 'Alex Chen',
    role: 'Full-Stack Developer',
    bio: 'Building developer tools that make coding feel like magic.',
    avatar: '/images/dev-avatar-2.jpg',
    featured: false,
  },
  {
    name: 'Maya Rodriguez',
    role: 'UX Designer & Founder',
    bio: 'Creating beautiful interfaces that people love to use every day.',
    avatar: '/images/dev-avatar-3.jpg',
    featured: false,
  },
  {
    name: 'Jordan Lee',
    role: 'Indie Game Developer',
    bio: 'Crafting immersive gaming experiences with a focus on storytelling.',
    avatar: '/images/dev-avatar-4.jpg',
    featured: false,
  },
]

export default function DeveloperSpotlight() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return

    const cards = cardsRef.current.querySelectorAll('.dev-card')

    gsap.fromTo(
      cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  const featuredDev = developers.find((d) => d.featured)
  const otherDevs = developers.filter((d) => !d.featured)

  return (
    <section
      id="developers"
      ref={sectionRef}
      style={{
        backgroundColor: '#0e0e0c',
        padding: '120px 48px',
      }}
    >
      <div className="max-w-content mx-auto">
        {/* Header */}
        <div style={{ marginBottom: 64 }}>
          <p
            className="font-body"
            style={{
              fontSize: 12,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              color: '#a3e635',
              marginBottom: 16,
            }}
          >
            DEVELOPER SPOTLIGHT
          </p>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(36px, 4vw, 56px)',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: '#fafaf9',
              marginBottom: 24,
              textTransform: 'uppercase',
            }}
          >
            Meet the makers
          </h2>
          <p
            className="font-body"
            style={{
              fontSize: 18,
              color: '#a1a1aa',
              maxWidth: 480,
              lineHeight: 1.6,
            }}
          >
            The creative minds building the future of software.
          </p>
        </div>

        {/* Asymmetric Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: 48 }}>
          {/* Left - Featured Card */}
          {featuredDev && (
            <div className="lg:col-span-7 dev-card">
              <div
                style={{
                  background: '#1a1a18',
                  border: '1px solid #2a2a28',
                  borderRadius: 24,
                  overflow: 'hidden',
                  height: '100%',
                }}
              >
                {/* Screenshot */}
                <div style={{ aspectRatio: '16/9', background: '#2a2a28', overflow: 'hidden' }}>
                  <img
                    src={featuredDev.screenshot}
                    alt={featuredDev.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                {/* Info */}
                <div style={{ padding: 32 }}>
                  <div className="flex items-center gap-4">
                    <img
                      src={featuredDev.avatar}
                      alt={featuredDev.name}
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        border: '2px solid #a3e635',
                        objectFit: 'cover',
                      }}
                    />
                    <div>
                      <h3
                        className="font-display"
                        style={{ fontSize: 24, fontWeight: 400, color: '#fafaf9' }}
                      >
                        {featuredDev.name}
                      </h3>
                      <p className="font-body" style={{ fontSize: 14, color: '#a1a1aa' }}>
                        {featuredDev.role}
                      </p>
                    </div>
                  </div>
                  <p
                    className="font-body"
                    style={{ fontSize: 16, color: '#d4d4d8', marginTop: 12, lineHeight: 1.6 }}
                  >
                    {featuredDev.bio}
                  </p>
                  <button
                    className="font-body flex items-center gap-2 transition-colors duration-200"
                    style={{
                      fontSize: 14,
                      color: '#a3e635',
                      marginTop: 20,
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    View Profile <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Right - Stacked Cards */}
          <div className="lg:col-span-5 flex flex-col" style={{ gap: 24 }}>
            {otherDevs.map((dev) => (
              <div
                key={dev.name}
                className="dev-card"
                style={{
                  background: '#1a1a18',
                  border: '1px solid #2a2a28',
                  borderRadius: 24,
                  padding: 24,
                }}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={dev.avatar}
                    alt={dev.name}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      objectFit: 'cover',
                    }}
                  />
                  <div>
                    <h3
                      className="font-display"
                      style={{ fontSize: 18, fontWeight: 400, color: '#fafaf9' }}
                    >
                      {dev.name}
                    </h3>
                    <p className="font-body" style={{ fontSize: 13, color: '#a1a1aa' }}>
                      {dev.role}
                    </p>
                  </div>
                </div>
                <p
                  className="font-body"
                  style={{ fontSize: 14, color: '#d4d4d8', marginTop: 8, lineHeight: 1.5 }}
                >
                  {dev.bio}
                </p>
                <button
                  className="font-body flex items-center gap-1 transition-colors duration-200"
                  style={{
                    fontSize: 13,
                    color: '#a3e635',
                    marginTop: 12,
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  View Apps <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
