import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import * as THREE from 'three'

const fluidSimulationFragmentShader = `
precision mediump float;

uniform sampler2D uPrevState;
uniform vec2 uResolution;
uniform vec4 iMouse;
uniform float uBrushSize;
uniform float uBrushStrength;
uniform float uFluidDecay;
uniform float uTrailLength;
uniform float uStopDecay;
uniform float uPointerActive;
uniform int uFrame;

varying vec2 v_uv;

vec3 encodeState(vec3 state) {
  return state / 0.8 + 0.5;
}

vec3 decodeState(vec3 raw) {
  return (raw - 0.5) * 0.8;
}

float lineDistance(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float t = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
  return length(p - (a + t * ab));
}

void main() {
  vec2 pixel = v_uv * uResolution;
  vec2 texel = 1.0 / uResolution;

  vec3 prev = decodeState(texture2D(uPrevState, v_uv).rgb);
  vec2 vel = prev.xy;
  float ink = prev.z;

  vec2 left = decodeState(texture2D(uPrevState, v_uv + vec2(-texel.x, 0.0)).rgb).xy;
  vec2 right = decodeState(texture2D(uPrevState, v_uv + vec2(texel.x, 0.0)).rgb).xy;
  vec2 up = decodeState(texture2D(uPrevState, v_uv + vec2(0.0, texel.y)).rgb).xy;
  vec2 down = decodeState(texture2D(uPrevState, v_uv + vec2(0.0, -texel.y)).rgb).xy;

  vel *= uFluidDecay;
  ink *= uTrailLength;

  vel += (left + right + up + down - 4.0 * vel) * 0.25;
  ink += (length(left) + length(right) + length(up) + length(down) - 4.0 * length(vel)) * 0.25;

  vec2 motionVector = iMouse.zw;
  float motionLen = length(motionVector);
  if (motionLen > 6.0) {
    motionVector = motionVector / motionLen * 6.0;
  }
  vec2 cursorPos = iMouse.xy;
  vec2 prevCursor = cursorPos - motionVector;
  float dist = mix(lineDistance(pixel, cursorPos, prevCursor), distance(pixel, cursorPos), 0.4);
  float brushSizeFactor = 2.2e-4 / uBrushSize;
  float strengthFactor = 0.03 * uBrushStrength;
  float falloff = exp(-dist * dist * brushSizeFactor);

  if (uPointerActive > 0.5) {
    vel += motionVector * strengthFactor * falloff;
    ink += falloff * strengthFactor * motionLen;
  }

  if (uPointerActive < 0.5 && length(vel) < 0.01) {
    vel += (vec2(0.0) - vel) * (1.0 - uStopDecay);
  }

  vel = clamp(vel, vec2(-0.4), vec2(0.4));
  ink = clamp(ink, -0.4, 0.4);

  gl_FragColor = vec4(encodeState(vec3(vel, ink)), 1.0);
}
`

const displayFragmentShader = `
precision mediump float;

uniform sampler2D uFluidState;
uniform vec2 uResolution;

varying vec2 v_uv;

vec3 decodeFluid(vec3 raw) {
  return (raw - 0.5) * 0.8;
}

vec3 hsv2rgb(float h, float s, float v) {
  float c = v * s;
  float x = c * (1.0 - abs(mod(h * 6.0, 2.0) - 1.0));
  float m = v - c;
  vec3 rgb;
  if (h < 0.166) rgb = vec3(c, x, 0.0);
  else if (h < 0.333) rgb = vec3(x, c, 0.0);
  else if (h < 0.5) rgb = vec3(0.0, c, x);
  else if (h < 0.666) rgb = vec3(0.0, x, c);
  else if (h < 0.833) rgb = vec3(x, 0.0, c);
  else rgb = vec3(c, 0.0, x);
  return rgb + m;
}

void main() {
  vec3 fluid = decodeFluid(texture2D(uFluidState, v_uv).rgb);
  vec2 velocity = fluid.xy;
  float density = fluid.z;

  vec2 distortedUV = v_uv + velocity * (0.038 + 0.18 * abs(density));
  distortedUV = floor(distortedUV * uResolution * 0.28) / (uResolution * 0.28);

  float distFromCenter = length(distortedUV - vec2(0.5));
  vec3 color = hsv2rgb(0.55 + density * 0.35, 0.85, 0.9);

  float swirl = sin(distFromCenter * 12.0 - length(velocity) * 5.0);
  color += swirl * 0.08;

  float glow = smoothstep(0.9, 0.0, distFromCenter);
  color *= glow;

  color += vec3(0.5, 0.2, 0.9) * abs(density) * 1.5;

  gl_FragColor = vec4(color, 1.0);
}
`

const vertexShader = `
varying vec2 v_uv;
void main() {
  v_uv = uv;
  gl_Position = vec4(position, 1.0);
}
`

export default function FluidHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const frameRef = useRef(0)
  const mouseRef = useRef({ x: 0, y: 0, prevX: 0, prevY: 0, active: false })
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.offsetWidth || window.innerWidth
    const height = container.offsetHeight || window.innerHeight * 0.6

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    container.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Scene setup
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const scene = new THREE.Scene()
    const plane = new THREE.PlaneGeometry(2, 2)

    // Render targets for ping-pong
    const rtOptions: THREE.RenderTargetOptions = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
    }
    let fluidA = new THREE.WebGLRenderTarget(width, height, rtOptions)
    let fluidB = new THREE.WebGLRenderTarget(width, height, rtOptions)

    // Fluid simulation material
    const fluidMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader: fluidSimulationFragmentShader,
      uniforms: {
        uPrevState: { value: fluidA.texture },
        uResolution: { value: new THREE.Vector2(width, height) },
        iMouse: { value: new THREE.Vector4(0, 0, 0, 0) },
        uBrushSize: { value: 2.0 },
        uBrushStrength: { value: 0.52 },
        uFluidDecay: { value: 0.986 },
        uTrailLength: { value: 0.95 },
        uStopDecay: { value: 0.84 },
        uPointerActive: { value: 0.0 },
        uFrame: { value: 0 },
      },
    })

    const fluidMesh = new THREE.Mesh(plane, fluidMaterial)
    const fluidScene = new THREE.Scene()
    fluidScene.add(fluidMesh)

    // Display material
    const displayMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader: displayFragmentShader,
      uniforms: {
        uFluidState: { value: fluidB.texture },
        uResolution: { value: new THREE.Vector2(width, height) },
      },
    })

    const displayMesh = new THREE.Mesh(plane, displayMaterial)
    scene.add(displayMesh)

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = rect.height - (e.clientY - rect.top)
      const prevX = mouseRef.current.x || x
      const prevY = mouseRef.current.y || y

      mouseRef.current = {
        x,
        y,
        prevX,
        prevY,
        active: true,
      }

      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => {
        mouseRef.current.active = false
      }, 100)
    }

    container.addEventListener('mousemove', handleMouseMove)

    // Animation loop
    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      frameRef.current++

      const mouse = mouseRef.current
      fluidMaterial.uniforms.uPrevState.value = fluidA.texture
      fluidMaterial.uniforms.iMouse.value.set(mouse.x, mouse.y, mouse.x - mouse.prevX, mouse.y - mouse.prevY)
      fluidMaterial.uniforms.uPointerActive.value = mouse.active ? 1.0 : 0.0
      fluidMaterial.uniforms.uFrame.value = frameRef.current

      // Render fluid simulation to fluidB
      renderer.setRenderTarget(fluidB)
      renderer.render(fluidScene, camera)

      // Render display to screen
      displayMaterial.uniforms.uFluidState.value = fluidB.texture
      renderer.setRenderTarget(null)
      renderer.render(scene, camera)

      // Swap
      const temp = fluidA
      fluidA = fluidB
      fluidB = temp

      // Update prev mouse
      mouseRef.current.prevX = mouse.x
      mouseRef.current.prevY = mouse.y
    }

    animate()

    // Resize
    const handleResize = () => {
      const w = container.offsetWidth
      const h = container.offsetHeight
      renderer.setSize(w, h)
      fluidA.setSize(w, h)
      fluidB.setSize(w, h)
      fluidMaterial.uniforms.uResolution.value.set(w, h)
      displayMaterial.uniforms.uResolution.value.set(w, h)
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    return () => {
      cancelAnimationFrame(animId)
      container.removeEventListener('mousemove', handleMouseMove)
      resizeObserver.disconnect()
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      fluidA.dispose()
      fluidB.dispose()
      renderer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <section className="relative w-full" style={{ height: '60vh', minHeight: '400px' }}>
      <div
        ref={containerRef}
        style={{ position: 'absolute', inset: 0, zIndex: 0 }}
      />
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-[#f0f0f0] mb-4"
            style={{ textShadow: '0 0 40px rgba(79,70,229,0.3)' }}>
          Free Online Calculators
        </h1>
        <p className="text-base sm:text-lg text-[#888888] max-w-xl leading-relaxed">
          Powerful, precise tools for mathematics, finance, and science.
        </p>
        <div className="mt-8 flex items-center gap-4">
          <button
            type="button"
            onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-3 bg-[#4f46e5] text-white text-sm font-medium rounded-lg hover:bg-[#4338ca] transition-colors"
          >
            Browse All Tools
          </button>
          <Link
            to="/calculator/scientific-calculator"
            className="px-6 py-3 bg-[#111111] text-[#f0f0f0] text-sm font-medium rounded-lg border border-[#1a1a1a] hover:border-[#444444] transition-colors"
          >
            Scientific Calculator
          </Link>
        </div>
      </div>
    </section>
  )
}
