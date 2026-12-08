import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const TOTAL_FLOORS = 14;
const FLOOR_HEIGHT = 0.34;
const TOWER_W = 2.0;
const TOWER_D = 2.0;

/**
 * Scroll-driven 3D tower matched to the light-studio architectural palette.
 */
function ScrollTowerMesh({ progressRef }) {
  const slabsRef = useRef(null);
  const coreRef = useRef(null);
  const wireRef = useRef(null);
  const foundationRef = useRef(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const totalH = TOTAL_FLOORS * FLOOR_HEIGHT;

  const geometries = useMemo(
    () => ({
      slab: new THREE.BoxGeometry(TOWER_W + 0.16, 0.06, TOWER_D + 0.16),
      core: new THREE.BoxGeometry(TOWER_W - 0.08, FLOOR_HEIGHT - 0.06, TOWER_D - 0.08),
      wire: new THREE.BoxGeometry(TOWER_W + 0.18, FLOOR_HEIGHT, TOWER_D + 0.18),
    }),
    []
  );

  const materials = useMemo(
    () => ({
      slab: new THREE.MeshStandardMaterial({
        color: "#18181b",
        metalness: 0.45,
        roughness: 0.4,
      }),
      core: new THREE.MeshPhysicalMaterial({
        color: "#cbd5e1",
        metalness: 0.15,
        roughness: 0.1,
        clearcoat: 1,
        emissive: new THREE.Color("#ff5a00"),
        emissiveIntensity: 0.04,
        transparent: true,
        opacity: 0.78,
      }),
      wire: new THREE.MeshBasicMaterial({
        color: "#2563eb",
        wireframe: true,
        transparent: true,
        opacity: 0.75,
      }),
    }),
    []
  );

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [geometries, materials]);

  useFrame(() => {
    const p = THREE.MathUtils.clamp(progressRef.current ?? 0, 0, 1);

    if (foundationRef.current) {
      const foundScale = THREE.MathUtils.smoothstep(p, 0.04, 0.25);
      foundationRef.current.scale.set(1, Math.max(0.05, foundScale), 1);
    }

    const buildProgress = THREE.MathUtils.clamp((p - 0.15) / 0.8, 0, 1);

    if (slabsRef.current && coreRef.current && wireRef.current) {
      for (let i = 0; i < TOTAL_FLOORS; i++) {
        const start = i / TOTAL_FLOORS;
        const span = 1 / TOTAL_FLOORS;
        const localT = THREE.MathUtils.clamp((buildProgress - start) / span, 0, 1);
        const eased = 1 - Math.pow(1 - localT, 3);

        const y = i * FLOOR_HEIGHT;
        const sY = Math.max(0.0001, eased);

        dummy.position.set(0, y + FLOOR_HEIGHT - 0.03, 0);
        dummy.scale.set(eased > 0.01 ? 1 : 0.0001, sY, eased > 0.01 ? 1 : 0.0001);
        dummy.updateMatrix();
        slabsRef.current.setMatrixAt(i, dummy.matrix);

        dummy.position.set(0, y + FLOOR_HEIGHT * 0.5, 0);
        dummy.scale.set(eased > 0.01 ? 1 : 0.0001, sY, eased > 0.01 ? 1 : 0.0001);
        dummy.updateMatrix();
        coreRef.current.setMatrixAt(i, dummy.matrix);

        dummy.position.set(0, y + FLOOR_HEIGHT * 0.5, 0);
        dummy.scale.set(eased > 0.01 ? 1.01 : 0.0001, sY, eased > 0.01 ? 1.01 : 0.0001);
        dummy.updateMatrix();
        wireRef.current.setMatrixAt(i, dummy.matrix);
      }

      slabsRef.current.instanceMatrix.needsUpdate = true;
      coreRef.current.instanceMatrix.needsUpdate = true;
      wireRef.current.instanceMatrix.needsUpdate = true;
    }

    materials.wire.opacity = THREE.MathUtils.lerp(0.75, 0.08, buildProgress);
    materials.core.emissiveIntensity = THREE.MathUtils.lerp(0.02, 0.22, p);
  });

  return (
    <group position={[0, -totalH * 0.45, 0]}>
      <mesh ref={foundationRef} position={[0, -0.14, 0]}>
        <boxGeometry args={[TOWER_W + 0.7, 0.28, TOWER_D + 0.7]} />
        <meshStandardMaterial color="#18181b" roughness={0.65} metalness={0.2} />
      </mesh>

      <instancedMesh ref={slabsRef} args={[geometries.slab, materials.slab, TOTAL_FLOORS]} />
      <instancedMesh ref={coreRef} args={[geometries.core, materials.core, TOTAL_FLOORS]} />
      <instancedMesh ref={wireRef} args={[geometries.wire, materials.wire, TOTAL_FLOORS]} />
    </group>
  );
}

function OrbitCamera({ progressRef }) {
  const { camera } = useThree();

  useFrame(() => {
    const p = THREE.MathUtils.clamp(progressRef.current ?? 0, 0, 1);
    const angle = p * Math.PI * 1.15 + 0.45;
    const radius = THREE.MathUtils.lerp(9.6, 8.2, p);
    const y = THREE.MathUtils.lerp(2.4, 3.8, p);

    camera.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    camera.lookAt(0, 0.4, 0);
  });

  return null;
}

export function ScrollBuildingCanvas({ progressRef, isInView = true }) {
  return (
    <Canvas
      dpr={[1.5, 2]}
      frameloop={isInView ? "always" : "never"}
      camera={{ position: [6.8, 2.4, 6.8], fov: 36 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[6, 12, 6]} intensity={2.0} color="#ffffff" />
      <directionalLight position={[-6, 5, -5]} intensity={0.9} color="#bfdbfe" />

      <OrbitCamera progressRef={progressRef} />
      <ScrollTowerMesh progressRef={progressRef} />

      <gridHelper args={[18, 18, "#a1a1aa", "#e4e4e7"]} position={[0, -2.4, 0]} />
    </Canvas>
  );
}

export default ScrollBuildingCanvas;
