import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: 12000, suffix: '+', label: 'Apps Available', prefix: '' },
  { value: 850, suffix: 'K+', label: 'Active Users', prefix: '' },
  { value: 4.8, suffix: '', label: 'Average Rating', prefix: '', isDecimal: true },
  { value: 150, suffix: '+', label: 'Countries', prefix: '' },
]

function AnimatedCounter({
  value,
  suffix,
  prefix,
  isDecimal,
  triggered,
}: {
  value: number
  suffix: string
  prefix: string
  isDecimal?: boolean
  triggered: boolean
}) {
  const [display, setDisplay] = useState(isDecimal ? '0.0' : '0')

  useEffect(() => {
    if (!triggered) return

    const obj = { val: 0 }
    gsap.to(obj, {
      val: value,
      duration: 1.5,
      ease: 'power2.out',
      onUpdate: () => {
        if (isDecimal) {
          setDisplay(obj.val.toFixed(1))
        } else {
          setDisplay(Math.floor(obj.val).toLocaleString())
        }
      },
    })
  }, [triggered, value, isDecimal])

  return (
    <span>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}

export default function StatsBar() {
  const sectionRef = useRef<HTMLElement>(null)
  const [triggered, setTriggered] = useState(false)

  useEffect(() => {
    if (!sectionRef.current) return

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      once: true,
      onEnter: () => setTriggered(true),
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section
      id="stats"
      ref={sectionRef}
      style={{
        backgroundColor: '#a3e635',
        padding: '64px 48px',
        width: '100%',
      }}
    >
      <div
        className="max-w-content mx-auto grid grid-cols-2 md:grid-cols-4"
        style={{ gap: 48, textAlign: 'center' }}
      >
        {stats.map((stat) => (
          <div key={stat.label}>
            <p
              className="font-display"
              style={{
                fontSize: 'clamp(32px, 4vw, 48px)',
                fontWeight: 400,
                color: '#0e0e0c',
              }}
            >
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                prefix={stat.prefix}
                isDecimal={stat.isDecimal}
                triggered={triggered}
              />
            </p>
            <p
              className="font-body"
              style={{
                fontSize: 16,
                color: '#3f6212',
                marginTop: 8,
              }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
