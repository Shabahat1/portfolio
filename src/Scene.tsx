import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei/core/Sparkles.js'
import { Bloom, ChromaticAberration, EffectComposer } from '@react-three/postprocessing'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { cinematic, motion } from './motion'

const offset = new THREE.Vector2(0.00034, 0.00015)
function Network({ light, full }: { light: boolean; full: boolean }) {
  const invalidate = useThree((s) => s.invalidate)
  const playing = useRef(false)
  const elapsed = useRef(0)
  useEffect(() => {
    // Keep the last GPU frame behind the lower sections. Repaint for
    // theme and resize changes, then resume only on return to the hero.
    let visible = false
    const update = () => {
      playing.current = visible && !document.hidden
      invalidate()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(document.getElementById('home')!)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [invalidate])
  const root = useRef<THREE.Group>(null!)
  const nodes = useRef<THREE.InstancedMesh>(null!)
  const size = useThree((s) => s.viewport)
  const colors = light ? ['#087a5c', '#117a81'] : ['#22e1ff', '#9460ff']
  const [positions, lines, shades] = useMemo(() => {
    let seed = 8234
    function random() {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const positions: THREE.Vector3[] = [],
      lines: number[] = [],
      shades: number[] = []
    for (let i = 0; i < (full ? 370 : 205); i++) {
      const x = (random() - 0.5) * size.width * 1.4,
        y = (random() - 0.5) * size.height * 1.35
      const p = new THREE.Vector3(x, y, (random() - 0.5) * 2.8)
      const color = new THREE.Color(colors[x < 0 ? 0 : 1])
      for (const other of positions)
        if (p.distanceTo(other) < (full ? 1.18 : 1.45)) {
          lines.push(...other.toArray(), ...p.toArray())
          shades.push(...color.toArray(), ...color.toArray())
        }
      positions.push(p)
    }
    return [positions, new Float32Array(lines), new Float32Array(shades)] as const
  }, [size.width, size.height, full, light])
  useLayoutEffect(() => {
    const obj = new THREE.Object3D()
    positions.forEach((p, i) => {
      obj.position.copy(p)
      obj.scale.setScalar(i % 7 === 0 ? 0.019 : 0.008)
      obj.updateMatrix()
      nodes.current.setMatrixAt(i, obj.matrix)
      nodes.current.setColorAt(
        i,
        new THREE.Color(colors[p.x < 0 ? 0 : 1]).multiplyScalar(i % 7 === 0 ? 2 : 0.7),
      )
    })
    nodes.current.instanceMatrix.needsUpdate = true
    if (nodes.current.instanceColor) nodes.current.instanceColor.needsUpdate = true
  }, [positions])
  useFrame(({ camera }, delta) => {
    if (playing.current) invalidate()
    elapsed.current += Math.min(0.05, delta)
    const t = elapsed.current,
      k = playing.current && delta < 0.25 ? 1 - Math.exp(-delta * 4) : 1
    camera.position.x += (motion.x * 0.34 - camera.position.x) * k
    camera.position.y += (-motion.y * 0.25 - motion.travel * 0.6 - camera.position.y) * k
    camera.position.z += (7 - motion.travel * 3.4 - camera.position.z) * k
    root.current.rotation.z = 0.035 * Math.sin(t * 0.14) + motion.travel * 0.2
    root.current.rotation.y = 0.12 * Math.cos(t * 0.12) + motion.travel * 0.55
    const mat = nodes.current.material as THREE.MeshBasicMaterial
    mat.opacity = 0.58 + 0.25 * Math.sin(t * 1.6)
  })
  return (
    <group ref={root}>
      <instancedMesh ref={nodes} args={[undefined, undefined, positions.length]}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial transparent toneMapped={false} />
      </instancedMesh>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
          <bufferAttribute attach="attributes-color" args={[shades, 3]} />
        </bufferGeometry>
        <lineBasicMaterial transparent opacity={light ? 0.14 : 0.16} vertexColors />
      </lineSegments>
      <Sparkles
        size={full ? 2.4 : 3.2}
        count={full ? 330 : 165}
        color={colors[0]}
        speed={0.28}
        scale={[size.width * 1.3, size.height * 1.25, 3]}
      />
    </group>
  )
}

export default function Scene({ light }: { light: boolean }) {
  const full =
    cinematic &&
    !light &&
    navigator.hardwareConcurrency >= 8 &&
    innerWidth >= 1150 &&
    ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) >= 8
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 54 }}
      frameloop="demand"
      dpr={[0.75, full ? 1.25 : 1]}
      gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
    >
      <Network light={light} full={full} />
      {full && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.85} luminanceThreshold={0.67} mipmapBlur />
          <ChromaticAberration offset={offset} />
        </EffectComposer>
      )}
    </Canvas>
  )
}
