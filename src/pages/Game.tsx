import { useEffect, useRef, useState } from 'react'

export default function Game() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [score, setScore] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const w = canvas.width, h = canvas.height

    let x = w / 2, y = h / 2, vx = 3, vy = 2.4, r = 18
    let raf = 0

    const loop = () => {
      ctx.fillStyle = '#0b0f14'
      ctx.fillRect(0, 0, w, h)

      x += vx; y += vy
      if (x - r < 0 || x + r > w) vx = -vx
      if (y - r < 0 || y + r > h) vy = -vy

      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fillStyle = '#61dafb'
      ctx.fill()

      raf = requestAnimationFrame(loop)
    }
    loop()

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const mx = e.clientX - rect.left
      const my = e.clientY - rect.top
      if (Math.hypot(mx - x, my - y) <= r) {
        setScore(s => s + 1)
        vx *= 1.08; vy *= 1.08
      }
    }
    canvas.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(raf)
      canvas.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <section>
      <h2>Game</h2>
      <p>Click the ball. Every hit speeds it up. Score: <strong>{score}</strong></p>
      <canvas ref={canvasRef} width={640} height={360} style={{ border: '1px solid #333', borderRadius: 8 }} />
    </section>
  )
}
