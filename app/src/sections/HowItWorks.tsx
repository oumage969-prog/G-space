import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: '1',
    title: 'Discover',
    description:
      'Browse thousands of apps across every category. Filter by platform, price, rating, and more.',
    filled: true,
  },
  {
    number: '2',
    title: 'Install',
    description:
      'One-click installation with automatic dependency resolution. Works on macOS, Windows, and Linux.',
    filled: false,
  },
  {
    number: '3',
    title: 'Create',
    description:
      'Build on top of installed tools with our integrated SDK. Ship faster with pre-built components.',
    filled: false,
  },
]

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null)
  const stepsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !stepsRef.current) return

    const stepEls = stepsRef.current.querySelectorAll('.step-item')
    const lineEls = stepsRef.current.querySelectorAll('.connecting-line')

    // Reveal steps sequentially
    stepEls.forEach((step: Element, i: number) => {
      gsap.fromTo(
        step,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: `top ${70 - i * 5}%`,
            once: true,
          },
        }
      )
    })

    // Animate connecting lines
    lineEls.forEach((line: Element, i: number) => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.8,
          ease: 'power2.inOut',
          transformOrigin: 'left',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: `top ${65 - i * 5}%`,
            once: true,
          },
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      style={{
        backgroundColor: '#fafaf9',
        padding: '120px 48px',
      }}
    >
      <div className="max-w-content mx-auto">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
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
            HOW IT WORKS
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
            Three steps to launch
          </h2>
          <p
            className="font-body"
            style={{
              fontSize: 18,
              color: '#52525b',
              lineHeight: 1.6,
            }}
          >
            From discovery to deployment in minutes.
          </p>
        </div>

        {/* Steps */}
        <div
          ref={stepsRef}
          className="grid grid-cols-1 md:grid-cols-3 relative"
          style={{ gap: 48 }}
        >
          {steps.map((step, i) => (
            <div key={step.number} className="relative">
              {/* Connecting line (except last) */}
              {i < steps.length - 1 && (
                <div
                  className="connecting-line hidden md:block"
                  style={{
                    position: 'absolute',
                    top: 24,
                    right: -24,
                    width: 'calc(100% - 48px)',
                    height: 1,
                    backgroundColor: '#e4e4e7',
                    zIndex: 0,
                  }}
                />
              )}

              <div className="step-item" style={{ position: 'relative', zIndex: 1 }}>
                {/* Number Circle */}
                <div
                  className="font-display flex items-center justify-center"
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    backgroundColor: step.filled ? '#a3e635' : 'transparent',
                    border: step.filled ? 'none' : '2px solid #a3e635',
                    color: step.filled ? '#0e0e0c' : '#18181b',
                    fontSize: 20,
                    fontWeight: 500,
                  }}
                >
                  {step.number}
                </div>

                {/* Title */}
                <h3
                  className="font-display"
                  style={{
                    fontSize: 24,
                    fontWeight: 400,
                    color: '#18181b',
                    marginTop: 24,
                  }}
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p
                  className="font-body"
                  style={{
                    fontSize: 16,
                    color: '#52525b',
                    marginTop: 12,
                    lineHeight: 1.6,
                  }}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
