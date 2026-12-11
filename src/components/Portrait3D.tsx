
import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Image, RoundedBox } from '@react-three/drei'
import type { Group } from 'three'
import portrait from '../assets/portrait.jpg'

function PortraitCard() {
  const cardRef = useRef<Group>(null)

  useFrame((state) => {
    if (!cardRef.current) return

    const { pointer } = state

    cardRef.current.rotation.y +=
      (pointer.x * 0.18 - cardRef.current.rotation.y) * 0.04

    cardRef.current.rotation.x +=
      (-pointer.y * 0.12 - cardRef.current.rotation.x) * 0.04

    cardRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.7) * 0.06
  })

  return (
    <group ref={cardRef}>

      {/* 3D card body */}
      <RoundedBox
        args={[3.3, 4.4, 0.16]}
        radius={0.12}
        smoothness={4}
        position={[0, 0, -0.08]}
      >
        <meshStandardMaterial
          color="#171717"
          metalness={0.65}
          roughness={0.25}
        />
      </RoundedBox>

      {/* Portrait image */}
      <Image
        url={portrait}
        scale={[3.15, 4.25]}
        position={[0, 0, 0.015]}
        transparent
      />

    </group>
  )
}

export default function Portrait3D() {
  return (
    <div className="relative z-20 h-[500px] w-full md:h-[620px]">

      <Canvas
        camera={{ position: [0, 0, 7], fov: 40 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.5} />

        <directionalLight
          position={[4, 5, 5]}
          intensity={2}
        />

        <Suspense fallback={null}>
          <PortraitCard />
        </Suspense>
      </Canvas>

    </div>
  )
}
