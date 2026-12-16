
import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { Stars, Sparkles, Float } from '@react-three/drei'
import {
  TextureLoader,
  SRGBColorSpace,
} from 'three'

function Planet() {
  const planetRef = useRef()
  const markerRef = useRef()

  const [earthDay, earthNight] = useLoader(
    TextureLoader,
    [
      '/textures/earth-day.jpg',
      '/textures/earth-night.jpg',
    ]
  )

  earthDay.colorSpace = SRGBColorSpace
  earthNight.colorSpace = SRGBColorSpace

  // Mumbai geographical coordinates
  const latitude = 19.076
  const longitude = 72.878

  const phi = (90 - latitude) * (Math.PI / 180)
  const theta = (longitude + 180) * (Math.PI / 180)

  const radius = 2.88

  const markerPosition = [
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  ]

  const initialRotation = Math.atan2(
    -markerPosition[0],
    markerPosition[2]
  )

  useFrame((state, delta) => {
    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.025
    }

    if (markerRef.current) {
      const pulse =
        1 + Math.sin(state.clock.elapsedTime * 3) * 0.05

      markerRef.current.scale.setScalar(pulse)
    }
  })

  return (
    <group>
      <group
        ref={planetRef}
        rotation={[0, initialRotation, 0]}
      >
        <mesh>
          <sphereGeometry args={[2.85, 128, 128]} />
          <meshPhysicalMaterial
            map={earthDay}
            emissiveMap={earthNight}
            emissive="#83baff"
            emissiveIntensity={0.8}
            roughness={0.8}
            metalness={0.08}
            clearcoat={0.3}
          />
        </mesh>

        {/* Mumbai marker */}
        <group position={markerPosition}>
          <group ref={markerRef}>
            <mesh>
              <sphereGeometry args={[0.035, 24, 24]} />
              <meshBasicMaterial
                color="#dffaff"
                toneMapped={false}
              />
            </mesh>

            <mesh>
              <sphereGeometry args={[0.075, 24, 24]} />
              <meshBasicMaterial
                color="#65dfff"
                transparent
                opacity={0.22}
                depthWrite={false}
              />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  )
}

function ChromeSpheres() {
  const chromeMaterial = {
    color: '#c7dcff',
    metalness: 0.65,
    roughness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
  }

  return (
    <>
      <Float
        speed={1.5}
        rotationIntensity={0.7}
        floatIntensity={0.6}
      >
        <mesh position={[-2.4, 1.7, 0.3]}>
          <sphereGeometry args={[0.19, 48, 48]} />
          <meshPhysicalMaterial {...chromeMaterial} />
        </mesh>
      </Float>

      <Float
        speed={1.2}
        rotationIntensity={0.8}
        floatIntensity={0.5}
      >
        <mesh position={[2.4, 1.0, 0.5]}>
          <sphereGeometry args={[0.13, 48, 48]} />
          <meshPhysicalMaterial {...chromeMaterial} />
        </mesh>
      </Float>

      <Float
        speed={1.8}
        rotationIntensity={0.6}
        floatIntensity={0.8}
      >
        <mesh position={[2.2, -1.8, 0.2]}>
          <sphereGeometry args={[0.22, 48, 48]} />
          <meshPhysicalMaterial {...chromeMaterial} />
        </mesh>
      </Float>

      <Float
        speed={1.4}
        rotationIntensity={0.9}
        floatIntensity={0.5}
      >
        <mesh position={[-2.5, -1.5, 0.4]}>
          <sphereGeometry args={[0.11, 48, 48]} />
          <meshPhysicalMaterial {...chromeMaterial} />
        </mesh>
      </Float>
    </>
  )
}

export default function SpaceScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.6], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.9} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={3.5}
        color="#d7e7ff"
      />

      <pointLight
        position={[-4, 1, 3]}
        intensity={35}
        color="#276bff"
      />

      <pointLight
        position={[3, -3, 2]}
        intensity={20}
        color="#a18aff"
      />

      <Stars
        radius={80}
        depth={50}
        count={1600}
        factor={3}
        fade
        speed={0.4}
      />

      <Sparkles
        count={180}
        scale={9}
        size={2.5}
        speed={0.6}
        color="#9ecaff"
      />

      <Suspense fallback={null}>
        <Planet />
      </Suspense>

      <ChromeSpheres />
    </Canvas>
  )
}
