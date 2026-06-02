import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const fragmentShader = `
uniform sampler2D iconTexture;
uniform vec4 ringColor;
varying vec2 vUv;
void main() {
  vec4 texColor = texture2D(iconTexture, vUv);
  gl_FragColor = texColor * ringColor;
}
`

const RING_COLORS: [number, number, number][] = [
  [0.957, 0.263, 0.376], // Developer Tools - Rose
  [0.639, 0.902, 0.208], // Productivity - Lime
  [0.133, 0.827, 0.933], // Creative Suite - Cyan
  [0.961, 0.620, 0.043], // Utilities - Amber
  [0.753, 0.518, 0.988], // Games - Purple
]

function generateIconAtlas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 1024
  const ctx = canvas.getContext('2d')!

  const iconsPerRow = 4
  const iconSize = 256
  const shapes = [
    // Hexagon
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      c.beginPath()
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6
        const x = cx + s * 0.4 * Math.cos(angle)
        const y = cy + s * 0.4 * Math.sin(angle)
        if (i === 0) c.moveTo(x, y)
        else c.lineTo(x, y)
      }
      c.closePath()
      c.fill()
    },
    // Lightning bolt
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      c.beginPath()
      c.moveTo(cx + s * 0.1, cy - s * 0.4)
      c.lineTo(cx - s * 0.15, cy + s * 0.05)
      c.lineTo(cx + s * 0.05, cy + s * 0.05)
      c.lineTo(cx - s * 0.1, cy + s * 0.4)
      c.lineTo(cx + s * 0.2, cy - s * 0.1)
      c.lineTo(cx - s * 0.05, cy - s * 0.1)
      c.closePath()
      c.fill()
    },
    // Cube
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      const sz = s * 0.25
      c.beginPath()
      c.moveTo(cx, cy - sz)
      c.lineTo(cx + sz * 0.866, cy - sz * 0.5)
      c.lineTo(cx + sz * 0.866, cy + sz * 0.5)
      c.lineTo(cx, cy + sz)
      c.lineTo(cx - sz * 0.866, cy + sz * 0.5)
      c.lineTo(cx - sz * 0.866, cy - sz * 0.5)
      c.closePath()
      c.fill()
      c.beginPath()
      c.moveTo(cx, cy - sz)
      c.lineTo(cx, cy)
      c.lineTo(cx + sz * 0.866, cy + sz * 0.5)
      c.moveTo(cx, cy)
      c.lineTo(cx - sz * 0.866, cy + sz * 0.5)
      c.stroke()
    },
    // Eye
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      c.beginPath()
      c.moveTo(cx - s * 0.35, cy)
      c.quadraticCurveTo(cx, cy - s * 0.35, cx + s * 0.35, cy)
      c.quadraticCurveTo(cx, cy + s * 0.35, cx - s * 0.35, cy)
      c.fill()
      c.fillStyle = '#1a1a18'
      c.beginPath()
      c.arc(cx, cy, s * 0.12, 0, Math.PI * 2)
      c.fill()
    },
    // Gear
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      const teeth = 8
      const outerR = s * 0.35
      const innerR = s * 0.25
      c.beginPath()
      for (let i = 0; i < teeth * 2; i++) {
        const angle = (Math.PI / teeth) * i
        const r = i % 2 === 0 ? outerR : innerR
        const x = cx + r * Math.cos(angle)
        const y = cy + r * Math.sin(angle)
        if (i === 0) c.moveTo(x, y)
        else c.lineTo(x, y)
      }
      c.closePath()
      c.fill()
      c.fillStyle = '#1a1a18'
      c.beginPath()
      c.arc(cx, cy, s * 0.1, 0, Math.PI * 2)
      c.fill()
    },
    // Star
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      const points = 5
      c.beginPath()
      for (let i = 0; i < points * 2; i++) {
        const angle = (Math.PI / points) * i - Math.PI / 2
        const r = i % 2 === 0 ? s * 0.35 : s * 0.15
        const x = cx + r * Math.cos(angle)
        const y = cy + r * Math.sin(angle)
        if (i === 0) c.moveTo(x, y)
        else c.lineTo(x, y)
      }
      c.closePath()
      c.fill()
    },
    // Wave
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      c.beginPath()
      c.moveTo(cx - s * 0.35, cy)
      for (let i = 0; i <= 20; i++) {
        const x = cx - s * 0.35 + (s * 0.7 * i) / 20
        const y = cy + Math.sin((i / 20) * Math.PI * 3) * s * 0.2
        c.lineTo(x, y)
      }
      c.lineTo(cx + s * 0.35, cy + s * 0.35)
      c.lineTo(cx - s * 0.35, cy + s * 0.35)
      c.closePath()
      c.fill()
    },
    // Diamond
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      c.beginPath()
      c.moveTo(cx, cy - s * 0.4)
      c.lineTo(cx + s * 0.3, cy)
      c.lineTo(cx, cy + s * 0.4)
      c.lineTo(cx - s * 0.3, cy)
      c.closePath()
      c.fill()
    },
    // Leaf
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      c.beginPath()
      c.ellipse(cx - s * 0.05, cy, s * 0.2, s * 0.35, -0.3, 0, Math.PI * 2)
      c.fill()
      c.beginPath()
      c.ellipse(cx + s * 0.05, cy, s * 0.2, s * 0.35, 0.3, 0, Math.PI * 2)
      c.fill()
    },
    // Circle ring
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      c.lineWidth = s * 0.06
      c.beginPath()
      c.arc(cx, cy, s * 0.25, 0, Math.PI * 2)
      c.stroke()
      c.lineWidth = 1
    },
    // Triangle
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      c.beginPath()
      c.moveTo(cx, cy - s * 0.35)
      c.lineTo(cx + s * 0.32, cy + s * 0.3)
      c.lineTo(cx - s * 0.32, cy + s * 0.3)
      c.closePath()
      c.fill()
    },
    // Square rotated
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      c.save()
      c.translate(cx, cy)
      c.rotate(Math.PI / 4)
      c.fillRect(-s * 0.22, -s * 0.22, s * 0.44, s * 0.44)
      c.restore()
    },
    // Arrow
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      c.beginPath()
      c.moveTo(cx - s * 0.25, cy - s * 0.08)
      c.lineTo(cx + s * 0.1, cy - s * 0.08)
      c.lineTo(cx + s * 0.1, cy - s * 0.25)
      c.lineTo(cx + s * 0.3, cy)
      c.lineTo(cx + s * 0.1, cy + s * 0.25)
      c.lineTo(cx + s * 0.1, cy + s * 0.08)
      c.lineTo(cx - s * 0.25, cy + s * 0.08)
      c.closePath()
      c.fill()
    },
    // Heart
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      c.beginPath()
      c.moveTo(cx, cy + s * 0.15)
      c.bezierCurveTo(cx, cy + s * 0.05, cx - s * 0.2, cy - s * 0.25, cx - s * 0.2, cy - s * 0.05)
      c.bezierCurveTo(cx - s * 0.2, cy + s * 0.1, cx, cy + s * 0.25, cx, cy + s * 0.35)
      c.bezierCurveTo(cx, cy + s * 0.25, cx + s * 0.2, cy + s * 0.1, cx + s * 0.2, cy - s * 0.05)
      c.bezierCurveTo(cx + s * 0.2, cy - s * 0.25, cx, cy + s * 0.05, cx, cy + s * 0.15)
      c.fill()
    },
    // Cross/Plus
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      const w = s * 0.1
      const l = s * 0.3
      c.fillRect(cx - w / 2, cy - l, w, l * 2)
      c.fillRect(cx - l, cy - w / 2, l * 2, w)
    },
    // Sparkle
    (c: CanvasRenderingContext2D, cx: number, cy: number, s: number) => {
      for (let i = 0; i < 4; i++) {
        const angle = (Math.PI / 2) * i
        c.beginPath()
        c.moveTo(cx, cy)
        c.lineTo(cx + Math.cos(angle - 0.2) * s * 0.35, cy + Math.sin(angle - 0.2) * s * 0.35)
        c.lineTo(cx + Math.cos(angle) * s * 0.45, cy + Math.sin(angle) * s * 0.45)
        c.lineTo(cx + Math.cos(angle + 0.2) * s * 0.35, cy + Math.sin(angle + 0.2) * s * 0.35)
        c.closePath()
        c.fill()
      }
      c.beginPath()
      c.arc(cx, cy, s * 0.08, 0, Math.PI * 2)
      c.fill()
    },
  ]

  const bgColors = [
    '#3d1f26', '#2a3d1a', '#1a2a3d', '#3d301a', '#2a1a3d',
    '#1a2a3d', '#3d1f26', '#2a3d1a', '#1a3d2a', '#3d301a',
    '#2a1a3d', '#1a2a3d', '#3d1f26', '#2a3d1a', '#1a3d2a', '#3d301a',
  ]

  for (let row = 0; row < iconsPerRow; row++) {
    for (let col = 0; col < iconsPerRow; col++) {
      const idx = row * iconsPerRow + col
      const x = col * iconSize
      const y = row * iconSize

      // Rounded rect background
      ctx.fillStyle = bgColors[idx] || '#1a1a18'
      const r = 32
      ctx.beginPath()
      ctx.roundRect(x + 8, y + 8, iconSize - 16, iconSize - 16, r)
      ctx.fill()

      // Icon shape
      ctx.fillStyle = '#ffffff'
      ctx.strokeStyle = '#ffffff'
      const cx = x + iconSize / 2
      const cy = y + iconSize / 2
      if (shapes[idx]) {
        shapes[idx](ctx, cx, cy, iconSize * 0.7)
      }
    }
  }

  return canvas
}

interface CylinderRingProps {
  ringIndex: number
  ringY: number
  radius: number
  atlasTexture: THREE.CanvasTexture
}

function CylinderRing({ ringIndex, ringY, radius, atlasTexture }: CylinderRingProps) {
  const meshRefs = useRef<THREE.Mesh[]>([])
  const groupRef = useRef<THREE.Group>(null)

  const instances = useMemo(() => {
    const cols = 16
    const rows = 3
    const horizontalArc = Math.PI * 1.6
    const verticalArc = Math.PI * 0.3
    const result: { position: [number, number, number]; rotation: [number, number, number]; uvOffset: [number, number] }[] = []

    for (let col = 0; col < cols; col++) {
      for (let row = 0; row < rows; row++) {
        const angleX = -horizontalArc / 2 + (col / (cols - 1)) * horizontalArc
        const angleY = -verticalArc / 2 + (row / (rows - 1)) * verticalArc

        const x = Math.sin(angleX) * Math.cos(angleY) * radius
        const y = Math.sin(angleY) * radius + ringY
        const z = Math.cos(angleX) * Math.cos(angleY) * radius

        result.push({
          position: [x, y, z],
          rotation: [angleY, -angleX, 0],
          uvOffset: [Math.floor(Math.random() * 4) / 4, Math.floor(Math.random() * 4) / 4],
        })
      }
    }
    return result
  }, [ringY, radius])

  const ringColor = useMemo(() => {
    const [r, g, b] = RING_COLORS[ringIndex % RING_COLORS.length]
    return new THREE.Vector4(r, g, b, 0.5)
  }, [ringIndex])

  const geometry = useMemo(() => new THREE.PlaneGeometry(0.35, 0.35), [])

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        iconTexture: { value: atlasTexture },
        ringColor: { value: ringColor },
      },
      transparent: true,
      side: THREE.DoubleSide,
    })
  }, [atlasTexture, ringColor])

  return (
    <group ref={groupRef}>
      {instances.map((instance, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) meshRefs.current[i] = el
          }}
          geometry={geometry}
          material={material}
          position={instance.position}
          rotation={instance.rotation}
        >
        </mesh>
      ))}
    </group>
  )
}

function CylinderScene() {
  const groupRef = useRef<THREE.Group>(null)
  const { viewport } = useThree()
  const currentSpeed = useRef(0.2)
  const isDragging = useRef(false)
  const dragStartX = useRef(0)
  const isHovered = useRef(false)

  const atlasTexture = useMemo(() => {
    const canvas = generateIconAtlas()
    const texture = new THREE.CanvasTexture(canvas)
    texture.needsUpdate = true
    return texture
  }, [])

  const cylinderData = useMemo(() => {
    const isMobile = viewport.width < 6
    return {
      radius: isMobile ? 1.8 : 2.5,
      height: isMobile ? 2.5 : 3.5,
    }
  }, [viewport.width])

  const rings = useMemo(() => {
    const count = 5
    const spacing = cylinderData.height / (count - 1)
    return Array.from({ length: count }, (_, i) => ({
      ringIndex: i,
      ringY: -cylinderData.height / 2 + i * spacing,
    }))
  }, [cylinderData])

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (isDragging.current) {
        const deltaX = e.clientX - dragStartX.current
        currentSpeed.current = (deltaX / window.innerWidth) * 10
        dragStartX.current = e.clientX
      }
    }

    const handlePointerDown = (e: PointerEvent) => {
      isDragging.current = true
      dragStartX.current = e.clientX
    }

    const handlePointerUp = () => {
      isDragging.current = false
    }

    const handlePointerEnter = () => {
      isHovered.current = true
    }

    const handlePointerLeave = () => {
      isHovered.current = false
      isDragging.current = false
    }

    const canvas = document.querySelector('canvas')
    if (canvas) {
      canvas.addEventListener('pointermove', handlePointerMove)
      canvas.addEventListener('pointerdown', handlePointerDown)
      canvas.addEventListener('pointerup', handlePointerUp)
      canvas.addEventListener('pointerenter', handlePointerEnter)
      canvas.addEventListener('pointerleave', handlePointerLeave)
    }

    return () => {
      if (canvas) {
        canvas.removeEventListener('pointermove', handlePointerMove)
        canvas.removeEventListener('pointerdown', handlePointerDown)
        canvas.removeEventListener('pointerup', handlePointerUp)
        canvas.removeEventListener('pointerenter', handlePointerEnter)
        canvas.removeEventListener('pointerleave', handlePointerLeave)
      }
    }
  }, [])

  useFrame((_, delta) => {
    if (!groupRef.current) return

    const baseSpeed = 0.2
    let targetSpeed: number

    if (isDragging.current) {
      targetSpeed = currentSpeed.current
    } else if (isHovered.current) {
      targetSpeed = baseSpeed * 0.1
    } else {
      targetSpeed = baseSpeed
    }

    currentSpeed.current += (targetSpeed - currentSpeed.current) * 0.1
    currentSpeed.current *= 0.95

    // Ensure minimum rotation
    if (Math.abs(currentSpeed.current) < 0.02 && !isDragging.current) {
      currentSpeed.current = baseSpeed * (isHovered.current ? 0.1 : 1)
    }

    groupRef.current.rotation.y += currentSpeed.current * delta * 50

    // Modulo wrap
    groupRef.current.rotation.y = groupRef.current.rotation.y % (Math.PI * 2)

    // Subtle tilt
    const tilt = isDragging.current ? 0.05 : 0
    groupRef.current.rotation.x = tilt * 0.3
    groupRef.current.rotation.z = tilt * 0.1

    // Per-ring wobble
    const time = performance.now() * 0.001
    groupRef.current.children.forEach((ring, i) => {
      const wobble = Math.sin(time * 0.5 + i * 0.5) * 0.02
      ring.rotation.x = wobble
      ring.rotation.y = wobble * 0.5
    })
  })

  return (
    <group ref={groupRef}>
      {rings.map((ring) => (
        <CylinderRing
          key={ring.ringIndex}
          ringIndex={ring.ringIndex}
          ringY={ring.ringY}
          radius={cylinderData.radius}
          atlasTexture={atlasTexture}
        />
      ))}
    </group>
  )
}

export default function IconCylinder() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      style={{ position: 'absolute', inset: 0, zIndex: 1 }}
      gl={{ antialias: true, alpha: false }}
      onCreated={({ gl }) => {
        gl.setClearColor('#0e0e0c')
      }}
    >
      <CylinderScene />
    </Canvas>
  )
}
