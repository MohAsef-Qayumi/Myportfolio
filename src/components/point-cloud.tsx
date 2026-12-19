"use client"

import { useEffect, useRef, useState } from "react"
import { Move, Pause, Play, RotateCcw } from "lucide-react"
import { useTheme } from "./theme-provider"

const tau = Math.PI * 2
const initial = { pitch: -0.39, yaw: 3.46, phase: 0 }
const { sin, cos, hypot } = Math

// Sweep circular sections along a trefoil. Keep the surface normals for lighting.
function buildKnot(rings: number, steps: number) {
  let seed = 410
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const points = []
  for (let i = 0; i < rings; i++) {
    const u = i * tau / rings
    const x = sin(u) + 2 * sin(2 * u)
    const y = cos(u) - 2 * cos(2 * u)
    const z = -1.24 * sin(3 * u)
    const dx = cos(u) + 4 * cos(2 * u)
    const dy = -sin(u) + 4 * sin(2 * u)
    const dz = -3.72 * cos(3 * u)
    const length = hypot(dx, dy)
    const speed = hypot(length, dz)
    const a = dx / length, b = dy / length, c = dz / speed
    for (let j = 0; j < steps; j++) {
      const v = j * tau / steps
      const nx = b * cos(v) + a * c * sin(v)
      const ny = -a * cos(v) + b * c * sin(v)
      const nz = -(length / speed) * sin(v)
      const dust = rand() < 0.045
      const radius = 0.82 + 0.055 * cos(6 * u + 2 * v) + (dust ? 0.9 * rand() ** 2 : 0)
      const orange = cos(u + 0.24 * sin(v + 2 * u) - 0.65) > 0.59
      points.push({
        x: x + nx * radius, y: y + ny * radius, z: z + nz * radius,
        nx, ny, nz, orange, scale: dust ? rand() * 0.9 + 0.2 : 1,
      })
    }
  }
  return points
}

export function PointCloud() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const view = useRef({ ...initial })
  const reset = useRef(() => {})
  const { theme } = useTheme()
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setPaused(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext("2d")
    if (!el || !ctx) return
    const points = el.clientWidth < 420 ? buildKnot(340, 68) : buildKnot(474, 84)
    const ink = theme === "dark" ? "#f9f7ee" : "#151512"
    const signal = theme === "dark" ? "#ff6435" : "#ff4816"
    let frame = 0, last = 0, visible = false
    let drag: { x: number; y: number } | null = null

    function paint() {
      if (!el || !ctx) return
      const { width, height } = el
      const scale = Math.min(width / 8.1, height / 8.4)
      const { phase } = view.current
      const pitch = view.current.pitch + 0.115 * sin(phase * 1.5)
      const yaw = view.current.yaw + 0.53 * sin(phase)
      const ca = cos(pitch), sa = sin(pitch), cb = cos(yaw), sb = sin(yaw)
      const roll = -0.4
      const cr = cos(roll), sr = sin(roll)
      ctx.clearRect(0, 0, width, height)
      let orange: boolean | undefined
      for (const p of points) {
        const nx = p.nz * cb - p.nx * sb
        const facing = nx * ca + p.ny * sa
        const x = p.x * cb + p.z * sb
        const z = p.z * cb - p.x * sb
        const y = p.y * ca - z * sa
        const depth = z * ca + p.y * sa
        const k = scale * (1 + depth * 0.041)
        const sx = width / 2 + (x * cr - y * sr) * k
        const sy = height / 2 + (x * sr + y * cr - 0.02) * k
        const light = Math.max(0, Math.min(1, 0.57 + 0.16 * depth - 0.18 * Math.abs(facing)))
        ctx.globalAlpha = (facing > 0 ? 0.76 : 0.24) * (0.54 + light * 0.68)
        if (p.orange !== orange) {
          orange = p.orange
          ctx.fillStyle = orange ? signal : ink
        }
        const size = k * (0.016 + 0.019 * light) * p.scale
        ctx.fillRect(sx - size / 2, sy - size / 2, size, size)
      }
    }

    function tick(now: number) {
      if (!visible || paused || document.hidden || drag) return
      if (now - last > 40) {
        view.current.phase += Math.min(70, now - last) * 0.00026
        last = now
        paint()
      }
      frame = requestAnimationFrame(tick)
    }
    function schedule() {
      cancelAnimationFrame(frame)
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    function start(e: PointerEvent) {
      if (!el || !e.isPrimary) return
      el.setPointerCapture(e.pointerId)
      drag = { x: e.clientX, y: e.clientY }
    }
    function move(e: PointerEvent) {
      if (!drag || !e.isPrimary) return
      view.current.yaw += (e.clientX - drag.x) / 120
      view.current.pitch -= (e.clientY - drag.y) / 120
      drag = { x: e.clientX, y: e.clientY }
      paint()
    }
    function stop() { drag = null; schedule() }
    reset.current = () => { view.current = { ...initial }; paint() }
    const size = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      el.width = Math.round(el.clientWidth * dpr)
      el.height = Math.round(el.clientHeight * dpr)
      paint()
    })
    const screen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      schedule()
    })
    size.observe(el)
    screen.observe(el)
    document.addEventListener("visibilitychange", schedule)
    el.addEventListener("pointerdown", start)
    el.addEventListener("pointermove", move)
    el.addEventListener("lostpointercapture", stop)
    return () => {
      size.disconnect()
      screen.disconnect()
      cancelAnimationFrame(frame)
      document.removeEventListener("visibilitychange", schedule)
      el.removeEventListener("pointerdown", start)
      el.removeEventListener("pointermove", move)
      el.removeEventListener("lostpointercapture", stop)
      reset.current = () => {}
    }
  }, [paused, theme])

  return (
    <figure className="sculpture">
      <div className="plot">
        <span aria-hidden="true" className="markers" />
        <canvas ref={canvas} aria-label="A rotating trefoil knot drawn as a three-dimensional point cloud" role="img" />
      </div>
      <figcaption>
        <span className="figure-label">Fig. 01 <span>/</span> Trefoil knot</span>
        <span className="drag-hint"><Move size={13} /> Drag to rotate</span>
        <button aria-label="Reset rotation" className="icon-button" onClick={() => reset.current()}>
          <RotateCcw size={14} />
        </button>
        <button aria-label={paused ? "Play rotation" : "Pause rotation"} className="icon-button" onClick={() => setPaused(!paused)}>
          {paused ? <Play size={13} fill="currentColor" /> : <Pause size={13} fill="currentColor" />}
        </button>
      </figcaption>
    </figure>
  )
}
