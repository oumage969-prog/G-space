import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Github, Twitter, MessageCircle, Youtube } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const footerColumns = [
  {
    title: 'PLATFORM',
    links: ['Browse Apps', 'Categories', 'Collections', 'New Releases', 'Top Rated'],
  },
  {
    title: 'DEVELOPERS',
    links: ['Publish Your App', 'Developer Docs', 'API Reference', 'SDK Downloads', 'Revenue Share'],
  },
  {
    title: 'COMPANY',
    links: ['About', 'Blog', 'Careers', 'Press Kit', 'Contact'],
  },
  {
    title: 'LEGAL',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Licenses'],
  },
]

const socialIcons = [
  { icon: Github, label: 'GitHub' },
  { icon: Twitter, label: 'X' },
  { icon: MessageCircle, label: 'Discord' },
  { icon: Youtube, label: 'YouTube' },
]

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!footerRef.current) return

    gsap.fromTo(
      footerRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          once: true,
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <footer
      id="footer"
      ref={footerRef}
      style={{
        backgroundColor: '#1a1a18',
        padding: '80px 48px 40px',
        borderTop: '1px solid #2a2a28',
      }}
    >
      <div className="max-w-content mx-auto">
        {/* Top Row */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Logo Column */}
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  backgroundColor: '#a3e635',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  className="font-display font-bold"
                  style={{ fontSize: 14, color: '#0e0e0c', lineHeight: 1 }}
                >
                  G
                </span>
              </div>
              <span
                className="font-display"
                style={{ fontSize: 16, fontWeight: 400, color: '#fafaf9' }}
              >
                GAGASPACE
              </span>
            </div>
            <p
              className="font-body"
              style={{
                fontSize: 14,
                color: '#a1a1aa',
                marginTop: 16,
                maxWidth: 200,
                lineHeight: 1.5,
              }}
            >
              The future of software, at your fingertips.
            </p>
          </div>

          {/* Link Columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p
                className="font-body"
                style={{
                  fontSize: 12,
                  textTransform: 'uppercase',
                  color: '#a1a1aa',
                  marginBottom: 20,
                  letterSpacing: '0.04em',
                }}
              >
                {col.title}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {col.links.map((link) => (
                  <li key={link} style={{ marginBottom: 8 }}>
                    <a
                      href="#"
                      className="font-body transition-colors duration-200"
                      style={{
                        fontSize: 14,
                        color: '#d4d4d8',
                        textDecoration: 'none',
                        lineHeight: 2.2,
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#fafaf9')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#d4d4d8')}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Row */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between"
          style={{
            marginTop: 64,
            borderTop: '1px solid #2a2a28',
            paddingTop: 24,
          }}
        >
          <p
            className="font-body"
            style={{ fontSize: 12, color: '#52525b' }}
          >
            &copy; 2025 GagaSpace. All rights reserved.
          </p>
          <div className="flex items-center gap-5" style={{ marginTop: '12px' }}>
            {socialIcons.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="transition-colors duration-200"
                style={{ color: '#52525b' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#fafaf9')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#52525b')}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
