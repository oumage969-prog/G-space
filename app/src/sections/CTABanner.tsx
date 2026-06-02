import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CTABanner() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return

    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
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
      id="cta"
      ref={sectionRef}
      style={{
        backgroundColor: '#0e0e0c',
        padding: '120px 48px',
      }}
    >
      <div
        ref={contentRef}
        className="max-w-content mx-auto"
        style={{ textAlign: 'center' }}
      >
        <p
          className="font-body"
          style={{
            fontSize: 18,
            color: '#a1a1aa',
            marginBottom: 16,
          }}
        >
          Ready to build something amazing?
        </p>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(36px, 4vw, 56px)',
            fontWeight: 400,
            letterSpacing: '-0.03em',
            lineHeight: 1.08,
            color: '#fafaf9',
            marginBottom: 32,
            textTransform: 'uppercase',
          }}
        >
          Join GagaSpace today
        </h2>
        <button
          className="font-body transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
          style={{
            fontSize: 16,
            fontWeight: 500,
            backgroundColor: '#a3e635',
            color: '#0e0e0c',
            padding: '16px 40px',
            borderRadius: 100,
            border: 'none',
            cursor: 'pointer',
            lineHeight: 1,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#bef264')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#a3e635')}
        >
          Get Started Free
        </button>
        <p style={{ marginTop: 24 }}>
          <a
            href="#"
            className="font-body transition-colors duration-200"
            style={{
              fontSize: 14,
              color: '#a1a1aa',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#a3e635')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#a1a1aa')}
          >
            Learn more about developer program &rarr;
          </a>
        </p>
      </div>
    </section>
  )
}
