import { useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface HeroSceneProps {
  reducedMotion: boolean;
  onCoreInteract?: () => void;
}

interface FloatingShapeSpec {
  id: number;
  position: [number, number, number];
  scale: number;
  speed: number;
  phase: number;
  color: string;
  kind: 'octa' | 'tetra' | 'box';
}

const FLOATING_SPECS: FloatingShapeSpec[] = [
  { id: 0, position: [-3.1, 1.85, -1.6], scale: 0.24, speed: 0.55, phase: 0.2, color: '#22d3ee', kind: 'octa' },
  { id: 1, position: [3.2, 2.0, -2.1], scale: 0.28, speed: 0.42, phase: 1.4, color: '#818cf8', kind: 'tetra' },
  { id: 2, position: [-2.6, -1.9, -1.3], scale: 0.2, speed: 0.65, phase: 2.3, color: '#a855f7', kind: 'box' },
  { id: 3, position: [2.8, -1.8, -1.4], scale: 0.26, speed: 0.48, phase: 3.1, color: '#38bdf8', kind: 'octa' },
  { id: 4, position: [0.4, 2.55, -2.4], scale: 0.19, speed: 0.6, phase: 4.0, color: '#67e8f9', kind: 'tetra' },
  { id: 5, position: [-0.8, -2.35, -2.0], scale: 0.22, speed: 0.52, phase: 5.1, color: '#818cf8', kind: 'box' },
  { id: 6, position: [3.85, 0.35, -2.8], scale: 0.3, speed: 0.38, phase: 2.8, color: '#22d3ee', kind: 'octa' },
  { id: 7, position: [-3.7, 0.1, -2.5], scale: 0.22, speed: 0.45, phase: 0.9, color: '#c084fc', kind: 'tetra' },
];

export default function HeroScene({ reducedMotion, onCoreInteract }: HeroSceneProps) {
  const { camera, pointer, viewport } = useThree();
  const rootGroupRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const outerLatticeRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);
  const shockwaveRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const floatingRefs = useRef<(THREE.Mesh | null)[]>([]);

  const [hovered, setHovered] = useState(false);
  const pulseEnergyRef = useRef(0);

  const isWide = viewport.width > 7.2;
  const targetOffsetX = isWide ? 1.85 : 0;
  const targetOffsetY = isWide ? 0 : 0.65;
  const targetScale = isWide ? 1 : 0.72;

  // Procedural star/constellation particle buffer
  const { positions, colors } = useMemo(() => {
    const count = 850;
    const posArray = new Float32Array(count * 3);
    const colArray = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#22d3ee'),
      new THREE.Color('#38bdf8'),
      new THREE.Color('#818cf8'),
      new THREE.Color('#c084fc'),
    ];

    for (let i = 0; i < count; i++) {
      const radius = 3.8 + Math.random() * 10.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      posArray[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      posArray[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      posArray[i * 3 + 2] = radius * Math.cos(phi) - 2.0;

      const c = palette[i % palette.length];
      colArray[i * 3] = c.r;
      colArray[i * 3 + 1] = c.g;
      colArray[i * 3 + 2] = c.b;
    }

    return { positions: posArray, colors: colArray };
  }, []);

  const triggerPulse = () => {
    pulseEnergyRef.current = 1;
    onCoreInteract?.();
  };

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    // Smoothly decay click pulse energy
    pulseEnergyRef.current = THREE.MathUtils.lerp(pulseEnergyRef.current, 0, dt * 2.6);
    const pulse = pulseEnergyRef.current;
    const motionFactor = reducedMotion ? 0.15 : 1;

    // Camera parallax + subtle scroll tilt
    const scrollShift = typeof window !== 'undefined' ? Math.min(window.scrollY / 900, 1) : 0;
    const camTargetX = pointer.x * 0.55 * motionFactor;
    const camTargetY = pointer.y * 0.35 * motionFactor - scrollShift * 0.4;
    const camTargetZ = 7.4 + scrollShift * 1.1;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camTargetX, dt * 3.5);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camTargetY, dt * 3.5);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camTargetZ, dt * 3.5);
    camera.lookAt(targetOffsetX * 0.35, targetOffsetY * 0.35, 0);

    if (rootGroupRef.current) {
      rootGroupRef.current.position.x = THREE.MathUtils.lerp(rootGroupRef.current.position.x, targetOffsetX, dt * 4);
      rootGroupRef.current.position.y = THREE.MathUtils.lerp(rootGroupRef.current.position.y, targetOffsetY, dt * 4);
      const hoverScale = hovered ? 1.04 : 1;
      const s = targetScale * hoverScale + pulse * 0.08;
      rootGroupRef.current.scale.setScalar(THREE.MathUtils.lerp(rootGroupRef.current.scale.x, s, dt * 6));
      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        pointer.x * 0.28 * motionFactor,
        dt * 3
      );
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        -pointer.y * 0.2 * motionFactor,
        dt * 3
      );
    }

    if (innerCoreRef.current) {
      const spinBoost = 1 + pulse * 3.2;
      innerCoreRef.current.rotation.y += dt * 0.45 * spinBoost * motionFactor;
      innerCoreRef.current.rotation.x += dt * 0.22 * spinBoost * motionFactor;
      const breathe = 1 + Math.sin(t * 2.2) * 0.04 + pulse * 0.14;
      innerCoreRef.current.scale.setScalar(breathe);
    }

    if (outerLatticeRef.current) {
      outerLatticeRef.current.rotation.y -= dt * 0.3 * (1 + pulse * 2.4) * motionFactor;
      outerLatticeRef.current.rotation.z += dt * 0.18 * motionFactor;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * (0.48 + pulse * 1.4) * motionFactor;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * (0.36 + pulse * 1.1) * motionFactor;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z += dt * (0.25 + pulse * 0.8) * motionFactor;
    }

    if (shockwaveRef.current) {
      const ringScale = 1.1 + (1 - pulse) * 2.4;
      shockwaveRef.current.scale.setScalar(pulse > 0.02 ? ringScale : 0.001);
      const mat = shockwaveRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = pulse * 0.55;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.035 * motionFactor + pointer.x * 0.08;
      particlesRef.current.rotation.x = Math.sin(t * 0.08) * 0.06 * motionFactor - pointer.y * 0.06;
    }

    floatingRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const spec = FLOATING_SPECS[idx];
      if (!spec) return;
      mesh.position.y = spec.position[1] + Math.sin(t * spec.speed + spec.phase) * 0.25 * motionFactor;
      mesh.rotation.x += dt * spec.speed * 0.8 * motionFactor;
      mesh.rotation.y += dt * spec.speed * 1.1 * motionFactor;
    });
  });

  return (
    <>
      <fog attach="fog" args={['#04060d', 7, 21]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 5]} intensity={1.75} color="#38bdf8" />
      <pointLight position={[-4, -3, 3]} intensity={2.2} color="#818cf8" distance={14} />
      <pointLight position={[3, 2, 4]} intensity={2.4} color="#22d3ee" distance={12} />

      {/* Interactive Star / Node Constellation */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.052}
          vertexColors
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Main Interactive Quantum Core */}
      <group
        ref={rootGroupRef}
        position={[targetOffsetX, targetOffsetY, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          if (typeof document !== 'undefined') document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          if (typeof document !== 'undefined') document.body.style.cursor = '';
        }}
        onClick={(e) => {
          e.stopPropagation();
          triggerPulse();
        }}
      >
        {/* Glowing Nucleus */}
        <mesh>
          <sphereGeometry args={[0.48, 28, 28]} />
          <meshBasicMaterial color={hovered ? '#67e8f9' : '#22d3ee'} transparent opacity={0.9} />
        </mesh>

        {/* Faceted Core Shell */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[1.02, 1]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive={hovered ? '#22d3ee' : '#0ea5e9'}
            emissiveIntensity={hovered ? 0.72 : 0.4}
            metalness={0.85}
            roughness={0.18}
            flatShading
          />
        </mesh>

        {/* Outer Geodesic Wireframe */}
        <mesh ref={outerLatticeRef}>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={hovered ? 0.62 : 0.38} />
        </mesh>

        {/* Pulse Shockwave Ring */}
        <mesh ref={shockwaveRef} rotation={[Math.PI / 2, 0, 0]} scale={0.001}>
          <ringGeometry args={[0.92, 1.0, 48]} />
          <meshBasicMaterial color="#67e8f9" transparent opacity={0} side={THREE.DoubleSide} />
        </mesh>

        {/* Gyroscopic Orbital Ring 1 (Cyan) */}
        <group ref={ring1Ref} rotation={[0.68, 0.36, 0]}>
          <mesh>
            <torusGeometry args={[1.95, 0.02, 16, 120]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#22d3ee"
              emissiveIntensity={0.85}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
          <mesh position={[1.95, 0, 0]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshBasicMaterial color="#a5f3fc" />
          </mesh>
        </group>

        {/* Gyroscopic Orbital Ring 2 (Indigo) */}
        <group ref={ring2Ref} rotation={[-0.78, 0.48, 0.25]}>
          <mesh>
            <torusGeometry args={[2.42, 0.017, 16, 120]} />
            <meshStandardMaterial
              color="#818cf8"
              emissive="#818cf8"
              emissiveIntensity={0.75}
              roughness={0.25}
              metalness={0.8}
            />
          </mesh>
          <mesh position={[-2.42, 0, 0]}>
            <sphereGeometry args={[0.068, 16, 16]} />
            <meshBasicMaterial color="#c7d2fe" />
          </mesh>
        </group>

        {/* Gyroscopic Orbital Ring 3 (Violet) */}
        <group ref={ring3Ref} rotation={[1.12, -0.52, 0.42]}>
          <mesh>
            <torusGeometry args={[2.9, 0.013, 12, 120]} />
            <meshStandardMaterial
              color="#a855f7"
              emissive="#a855f7"
              emissiveIntensity={0.6}
              roughness={0.3}
              metalness={0.75}
            />
          </mesh>
          <mesh position={[0, 2.9, 0]}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshBasicMaterial color="#e9d5ff" />
          </mesh>
        </group>

        {/* Orbiting Geometric Satellites */}
        {FLOATING_SPECS.map((spec, idx) => (
          <mesh
            key={spec.id}
            ref={(el) => {
              floatingRefs.current[idx] = el;
            }}
            position={spec.position}
            scale={spec.scale}
          >
            {spec.kind === 'octa' && <octahedronGeometry args={[1, 0]} />}
            {spec.kind === 'tetra' && <tetrahedronGeometry args={[1, 0]} />}
            {spec.kind === 'box' && <boxGeometry args={[1.15, 1.15, 1.15]} />}
            <meshStandardMaterial
              color={spec.color}
              emissive={spec.color}
              emissiveIntensity={0.45}
              wireframe={idx % 2 === 1}
              metalness={0.7}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}
