import { useEffect, useRef } from 'react'
import './StarfieldBackground.css'

interface Star {
  x: number
  y: number
  z: number
}

interface StarfieldBackgroundProps {
  starCount?: number
  speed?: number
  starColor?: string
}

const StarfieldBackground: React.FC<StarfieldBackgroundProps> = ({
  starCount = 1000,
  speed = 0.05,
  starColor = '#ffffff'
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationFrameRef = useRef<number>()
  const starsRef = useRef<Star[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Initialize stars
    const initStars = (): Star[] => {
      const stars: Star[] = []
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: (Math.random() - 0.5) * 2000,
          y: (Math.random() - 0.5) * 2000,
          z: Math.random() * 1000
        })
      }
      return stars
    }

    starsRef.current = initStars()

    // Animation loop
    const animate = () => {
      ctx.fillStyle = 'black'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width / 2
      const centerY = canvas.height / 2

      starsRef.current.forEach((star) => {
        // Move star closer to create tunnel effect
        star.z -= speed * 50

        // Calculate 3D to 2D projection
        const distance = Math.max(star.z, 1)
        const perspective = 500 / distance
        const x = centerX + star.x * perspective
        const y = centerY + star.y * perspective

        // Calculate star size based on distance (closer = bigger, classic tunnel effect)
        const starSize = Math.max(0.5, (1 - distance / 1000) * 2.5)

        // Draw star if it's on screen
        if (x > -50 && x < canvas.width + 50 && y > -50 && y < canvas.height + 50) {
          ctx.globalAlpha = 1
          ctx.fillStyle = starColor
          ctx.beginPath()
          ctx.arc(x, y, starSize, 0, Math.PI * 2)
          ctx.fill()
        }

        // Reset star if it's too close (behind camera) - respawn at back
        if (star.z <= 0) {
          star.x = (Math.random() - 0.5) * 2000
          star.y = (Math.random() - 0.5) * 2000
          star.z = 1000
        }
      })

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [starCount, speed, starColor])

  return (
    <canvas
      ref={canvasRef}
      className="starfield-background"
    />
  )
}

export default StarfieldBackground

