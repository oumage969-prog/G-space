import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const categories = [
  { name: 'Developer Tools', count: '2,847 apps', image: '/images/cat-dev-tools.jpg', color: '#f43f5e' },
  { name: 'Productivity', count: '1,532 apps', image: '/images/cat-productivity.jpg', color: '#a3e635' },
  { name: 'Creative Suite', count: '3,201 apps', image: '/images/cat-creative.jpg', color: '#22d3ee' },
  { name: 'Utilities', count: '987 apps', image: '/images/cat-utilities.jpg', color: '#f59e0b' },
  { name: 'Games', count: '4,563 apps', image: '/images/cat-games.jpg', color: '#c084fc' },
  { name: 'Education', count: '1,104 apps', image: '/images/cat-education.jpg', color: '#38bdf8' },
]

function CategoryCard({ category }: { category: typeof categories[0] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="cat-card"
      style={{
        background: '#1a1a18',
        border: '1px solid #2a2a28',
        borderRadius: 24,
        overflow: 'hidden',
        height: 400,
        position: 'relative',
        cursor: 'pointer',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Split Image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
        }}
      >
        {/* Left half */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${category.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            clipPath: 'inset(0 50% 0 0)',
            transform: hovered ? 'translateX(-40px)' : 'translateX(0)',
            transition: 'transform 1.5s cubic-bezier(0.445, 0.05, 0.55, 0.95)',
          }}
        />
        {/* Right half */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${category.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            clipPath: 'inset(0 0 0 50%)',
            transform: hovered ? 'translateX(40px)' : 'translateX(0)',
            transition: 'transform 1.5s cubic-bezier(0.445, 0.05, 0.55, 0.95)',
          }}
        />
      </div>

      {/* Gradient Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, transparent 50%, rgba(14,14,12,0.9) 100%)',
          zIndex: 1,
        }}
      />

      {/* Color tint overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: category.color,
          opacity: 0.08,
          zIndex: 2,
        }}
      />

      {/* Text */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: 32,
          zIndex: 3,
        }}
      >
        <h3
          className="font-display"
          style={{
            fontSize: 28,
            fontWeight: 400,
            color: '#fafaf9',
          }}
        >
          {category.name}
        </h3>
        <p
          className="font-body"
          style={{
            fontSize: 14,
            color: '#a1a1aa',
            marginTop: 4,
          }}
        >
          {category.count}
        </p>
        <div
          className="flex items-center gap-1 font-body"
          style={{
            fontSize: 14,
            color: '#a3e635',
            marginTop: 12,
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
        >
          Explore <ArrowRight size={14} />
        </div>
      </div>
    </div>
  )
}

export default function Categories() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !gridRef.current) return

    const cards = gridRef.current.querySelectorAll('.cat-card')

    gsap.fromTo(
      cards,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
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

  return (
    <section
      id="categories"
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
            BROWSE BY CATEGORY
          </p>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(36px, 4vw, 56px)',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: '#fafaf9',
              textTransform: 'uppercase',
            }}
          >
            Find your next tool
          </h2>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          style={{ gap: 24 }}
        >
          {categories.map((cat) => (
            <CategoryCard key={cat.name} category={cat} />
          ))}
        </div>
      </div>
    </section>
  )
}
