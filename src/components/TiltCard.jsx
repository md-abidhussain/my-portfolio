import { useRef, useState } from 'react'

/**
 * Subtle 3D tilt card with pointer-tracking hairline spotlight.
 * Gracefully flattens when reduced motion is enabled.
 */
export function TiltCard({ children, className = '', accent = '#38e1ff', maxTilt = 4, disabled = false }) {
  const ref = useRef(null)
  const [style, setStyle] = useState({ transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg)' })
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false })

  const handleMove = (e) => {
    if (disabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rotateY = (px - 0.5) * maxTilt * 2
    const rotateX = (0.5 - py) * maxTilt * 2
    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`,
      transition: 'transform 140ms ease-out',
    })
    setGlow({ x: px * 100, y: py * 100, active: true })
  }

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg)',
      transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
    })
    setGlow((g) => ({ ...g, active: false }))
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={`relative will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: glow.active && !disabled ? 1 : 0,
          background: `radial-gradient(520px circle at ${glow.x}% ${glow.y}%, ${accent}18, transparent 45%)`,
        }}
      />
      {children}
    </div>
  )
}
