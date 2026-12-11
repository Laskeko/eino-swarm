import { createContext, useContext, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { showLoginGate } from "@/lib/account-models"
import { useApp } from "@/store/app"
import fragment from "@/assets/fofa-one/home.frag?raw"

export const HomeFieldHost = createContext<HTMLDivElement | null>(null)

/** The welcome screen owns the field's lifetime. Its canvas also paints behind the title bar. */
export function HomeField() {
  const host = useContext(HomeFieldHost)
  const loginRequired = useApp(s => showLoginGate(s.meta))
  return host && !loginRequired ? createPortal(<HomeCanvas />, host) : null
}

function HomeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !window.WebGLRenderingContext) return
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" })
    if (!gl) return
    const program = gl.createProgram()
    const vertex = gl.createShader(gl.VERTEX_SHADER)
    const pixel = gl.createShader(gl.FRAGMENT_SHADER)
    const buffer = gl.createBuffer()
    const release = () => {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(pixel)
      gl.deleteShader(vertex)
    }
    if (!program || !vertex || !pixel || !buffer) { release(); return }
    gl.shaderSource(vertex, "attribute vec2 a_position; void main(){ gl_Position=vec4(a_position,0.,1.); }")
    gl.shaderSource(pixel, fragment)
    for (const shader of [vertex, pixel]) {
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { release(); return }
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, "a_position")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const resolution = gl.getUniformLocation(program, "u_resolution")
    const time = gl.getUniformLocation(program, "u_time")
    const light = gl.getUniformLocation(program, "u_light")
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let timer: number | undefined
    let inView = true
    const start = performance.now()
    function paint() {
      window.clearTimeout(timer)
      if (!canvas || !gl || document.hidden || !inView || !canvas.clientWidth || !canvas.clientHeight) return
      // The source field is deliberately soft. A half-size backing store
      // avoids shading every Retina pixel underneath an idle input field.
      const width = Math.max(1, Math.round(canvas.clientWidth / 2))
      const height = Math.max(1, Math.round(canvas.clientHeight / 2))
      if (width !== canvas.width || height !== canvas.height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
      gl.uniform2f(resolution, width, height)
      gl.uniform1f(time, motion.matches ? 2.4 : (performance.now() - start) / 1000)
      gl.uniform1f(light, document.documentElement.classList.contains("dark") ? 0 : 1)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      canvas.dataset.ready = "true"
      if (!motion.matches) timer = window.setTimeout(paint, 1000 / 15)
    }
    const observer = new ResizeObserver(paint)
    const visible = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; paint() })
    const theme = new MutationObserver(paint)
    observer.observe(canvas)
    visible.observe(canvas)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    motion.addEventListener("change", paint)
    document.addEventListener("visibilitychange", paint)
    const lost = () => { window.clearTimeout(timer); delete canvas.dataset.ready }
    canvas.addEventListener("webglcontextlost", lost)
    paint()
    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
      visible.disconnect()
      theme.disconnect()
      motion.removeEventListener("change", paint)
      document.removeEventListener("visibilitychange", paint)
      canvas.removeEventListener("webglcontextlost", lost)
      release()
    }
  }, [])
  return <canvas ref={canvasRef} aria-hidden="true" className="fofa-home-field" />
}
