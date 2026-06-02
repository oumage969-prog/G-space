import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const apps = [
  {
    name: 'Aether Code',
    developer: 'Nova Studio',
    description: 'AI-powered code completion that understands your entire codebase context.',
    icon: '⚡',
    color: '#f43f5e',
    bgTint: 'rgba(244,63,94,0.1)',
    tags: ['AI', 'Developer'],
    rating: 4.9,
    reviews: '2.4K',
    price: 'Free',
  },
  {
    name: 'FlowState',
    developer: 'Mindful Apps',
    description: 'Deep work timer with distraction blocking and ambient soundscapes.',
    icon: '🌊',
    color: '#a3e635',
    bgTint: 'rgba(163,230,53,0.1)',
    tags: ['Productivity', 'Focus'],
    rating: 4.8,
    reviews: '1.8K',
    price: '$4.99',
  },
  {
    name: 'PixelForge',
    developer: 'Creative Labs',
    description: 'Next-gen image editor with neural style transfer and batch processing.',
    icon: '🎨',
    color: '#22d3ee',
    bgTint: 'rgba(34,211,238,0.1)',
    tags: ['Creative', 'Design'],
    rating: 4.7,
    reviews: '3.1K',
    price: '$12.99',
  },
  {
    name: 'CloudSync Pro',
    developer: 'DataStream Inc',
    description: 'Real-time file synchronization across unlimited devices with end-to-end encryption.',
    icon: '☁️',
    color: '#38bdf8',
    bgTint: 'rgba(56,189,248,0.1)',
    tags: ['Utilities', 'Cloud'],
    rating: 4.6,
    reviews: '5.2K',
    price: '$9.99/mo',
  },
  {
    name: 'Nebula Engine',
    developer: 'GameCraft',
    description: 'Lightweight game engine with visual scripting and built-in asset marketplace.',
    icon: '🎮',
    color: '#c084fc',
    bgTint: 'rgba(192,132,252,0.1)',
    tags: ['Games', 'Engine'],
    rating: 4.9,
    reviews: '890',
    price: 'Free',
  },
  {
    name: 'LearnPath AI',
    developer: 'EduTech Solutions',
    description: 'Adaptive learning platform that personalizes courses to your pace and style.',
    icon: '📚',
    color: '#f59e0b',
    bgTint: 'rgba(245,158,11,0.1)',
    tags: ['Education', 'AI'],
    rating: 4.5,
    reviews: '1.2K',
    price: '$7.99/mo',
  },
  {
    name: 'SecureVault',
    developer: 'Shield Technologies',
    description: 'Password manager with biometric authentication and secure sharing.',
    icon: '🔒',
    color: '#a3e635',
    bgTint: 'rgba(163,230,53,0.1)',
    tags: ['Security', 'Utilities'],
    rating: 4.8,
    reviews: '4.5K',
    price: '$3.99/mo',
  },
  {
    name: 'VectorMind',
    developer: 'Nova Studio',
    description: 'Create stunning vector illustrations with AI-assisted drawing tools.',
    icon: '✏️',
    color: '#22d3ee',
    bgTint: 'rgba(34,211,238,0.1)',
    tags: ['Creative', 'Vector'],
    rating: 4.7,
    reviews: '1.5K',
    price: '$19.99',
  },
]

function AppCard({ app }: { app: typeof apps[0] }) {
  return (
    <div
      className="app-card transition-all duration-300"
      style={{
        background: '#ffffff',
        border: '1px solid #e4e4e7',
        borderRadius: 24,
        padding: 32,
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.08)'
        e.currentTarget.style.borderColor = '#a3e635'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = '#e4e4e7'
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 16,
          backgroundColor: app.bgTint,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 36,
        }}
      >
        {app.icon}
      </div>

      {/* Name */}
      <h3
        className="font-display"
        style={{
          fontSize: 20,
          fontWeight: 400,
          color: '#18181b',
          marginTop: 20,
          letterSpacing: '-0.01em',
        }}
      >
        {app.name}
      </h3>

      {/* Developer */}
      <p
        className="font-body"
        style={{
          fontSize: 14,
          color: '#a1a1aa',
          marginTop: 4,
        }}
      >
        {app.developer}
      </p>

      {/* Description */}
      <p
        className="font-body"
        style={{
          fontSize: 14,
          color: '#52525b',
          marginTop: 12,
          lineHeight: 1.5,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {app.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2" style={{ marginTop: 16 }}>
        {app.tags.map((tag) => (
          <span
            key={tag}
            className="font-body"
            style={{
              fontSize: 12,
              backgroundColor: '#f4f4f5',
              color: '#71717a',
              padding: '4px 12px',
              borderRadius: 100,
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Rating */}
      <div className="flex items-center gap-2" style={{ marginTop: 16 }}>
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={14}
              fill={star <= Math.floor(app.rating) ? '#f59e0b' : '#e4e4e7'}
              color={star <= Math.floor(app.rating) ? '#f59e0b' : '#e4e4e7'}
            />
          ))}
        </div>
        <span
          className="font-body"
          style={{ fontSize: 14, fontWeight: 500, color: '#18181b' }}
        >
          {app.rating}
        </span>
        <span
          className="font-body"
          style={{ fontSize: 12, color: '#a1a1aa' }}
        >
          ({app.reviews})
        </span>
      </div>

      {/* Price */}
      <p
        className="font-body"
        style={{
          fontSize: 16,
          fontWeight: 500,
          color: '#18181b',
          marginTop: 16,
        }}
      >
        {app.price}
      </p>
    </div>
  )
}

export default function FeaturedApps() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return

    const cards = cardsRef.current.querySelectorAll('.app-card')

    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section
      id="featured"
      ref={sectionRef}
      style={{
        backgroundColor: '#fafaf9',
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
              color: '#a1a1aa',
              marginBottom: 16,
            }}
          >
            FEATURED THIS WEEK
          </p>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(36px, 4vw, 56px)',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: '#18181b',
              marginBottom: 24,
              textTransform: 'uppercase',
            }}
          >
            Curated for you
          </h2>
          <p
            className="font-body"
            style={{
              fontSize: 18,
              color: '#52525b',
              maxWidth: 560,
              lineHeight: 1.6,
            }}
          >
            Hand-picked apps from the most innovative developers on GagaSpace.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ gap: 24 }}
        >
          {apps.map((app) => (
            <AppCard key={app.name} app={app} />
          ))}
        </div>
      </div>
    </section>
  )
}
