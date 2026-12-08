import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/**
 * ============================================================================
 * TWEAKABLE PARAMETERS — Light Studio Architectural Scale Model
 * Matches the crisp white / #0A0A0A charcoal / #FF5A00 Safety Orange UI theme.
 * ============================================================================
 */
export const TOWER_CONFIG = {
  podiumFloors: 3,
  midFloors: 10,
  crownFloors: 5,
  floorHeight: 0.32,
  rotationSpeed: 0.11,
  constructionDuration: 2.6,
  glassColor: "#cbd5e1",
  steelColor: "#18181b",
  mullionColor: "#27272a",
  wireframeColor: "#2563eb",
  glowColor: "#ff5a00",
};

const BG_BUILDINGS = [
  { pos: [-5.8, 0, -4.2], size: [1.7, 2.8, 1.7] },
  { pos: [5.6, 0, -4.6], size: [2.0, 3.6, 1.8] },
  { pos: [-5.2, 0, 3.4], size: [1.5, 2.0, 1.5] },
  { pos: [5.2, 0, 3.2], size: [1.6, 2.4, 1.6] },
  { pos: [0.4, 0, -6.4], size: [2.8, 3.2, 1.6] },
];

/**
 * Architectural Studio Maquette:
 * - Crisp charcoal-steel slabs & perimeter columns
 * - Cool daylight architectural glass curtain wall
 * - Light-slate interior core that illuminates Safety Orange on hover
 * - Matte white/zinc surrounding skyline blocks
 */
function ArchitecturalTower({ startAnimation = true, onHoverChange }) {
  const groupRef = useRef(null);
  const slabsRef = useRef(null);
  const glassRef = useRef(null);
  const coreLightRef = useRef(null);
  const wireRef = useRef(null);
  const columnsRef = useRef(null);
  const craneJibRef = useRef(null);

  const [hovered, setHovered] = useState(false);
  const progressRef = useRef(0);
  const hoverMixRef = useRef(0);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const { podiumFloors, midFloors, crownFloors, floorHeight } = TOWER_CONFIG;
  const totalFloors = podiumFloors + midFloors + crownFloors;
  const totalHeight = totalFloors * floorHeight;

  const floorSpecs = useMemo(() => {
    const specs = [];
    for (let i = 0; i < totalFloors; i++) {
      let w = 2.15;
      let d = 2.15;
      if (i < podiumFloors) {
        w = 3.1;
        d = 2.95;
      } else if (i >= podiumFloors + midFloors) {
        w = 1.68;
        d = 1.68;
      }
      specs.push({ w, d, y: i * floorHeight });
    }
    return specs;
  }, [totalFloors, podiumFloors, midFloors, floorHeight]);

  const geometries = useMemo(
    () => ({
      slab: new THREE.BoxGeometry(1, 0.055, 1),
      glass: new THREE.BoxGeometry(1, floorHeight - 0.06, 1),
      innerCore: new THREE.BoxGeometry(1, floorHeight - 0.1, 1),
      wire: new THREE.BoxGeometry(1, floorHeight, 1),
      column: new THREE.BoxGeometry(0.065, floorHeight, 0.065),
    }),
    [floorHeight]
  );

  const materials = useMemo(
    () => ({
      slab: new THREE.MeshStandardMaterial({
        color: TOWER_CONFIG.steelColor,
        metalness: 0.45,
        roughness: 0.4,
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: TOWER_CONFIG.glassColor,
        metalness: 0.12,
        roughness: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        reflectivity: 0.9,
        transparent: true,
        opacity: 0.05,
      }),
      innerCore: new THREE.MeshStandardMaterial({
        color: "#f4f4f5",
        emissive: new THREE.Color(TOWER_CONFIG.glowColor),
        emissiveIntensity: 0.0,
        roughness: 0.45,
      }),
      wire: new THREE.MeshBasicMaterial({
        color: TOWER_CONFIG.wireframeColor,
        wireframe: true,
        transparent: true,
        opacity: 0.75,
      }),
      column: new THREE.MeshStandardMaterial({
        color: TOWER_CONFIG.mullionColor,
        metalness: 0.65,
        roughness: 0.35,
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

  const colNormOffsets = useMemo(
    () => [
      [-0.5, -0.5],
      [0, -0.5],
      [0.5, -0.5],
      [0.5, 0],
      [0.5, 0.5],
      [0, 0.5],
      [-0.5, 0.5],
      [-0.5, 0],
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (startAnimation && progressRef.current < 1) {
      progressRef.current = Math.min(
        1,
        progressRef.current + dt / TOWER_CONFIG.constructionDuration
      );
    }

    const masterP = progressRef.current;

    if (
      slabsRef.current &&
      glassRef.current &&
      coreLightRef.current &&
      wireRef.current &&
      columnsRef.current
    ) {
      let colIdx = 0;

      for (let i = 0; i < totalFloors; i++) {
        const { w, d, y } = floorSpecs[i];
        const floorStart = (i / totalFloors) * 0.72;
        const floorSpan = 0.28;
        const rawT = THREE.MathUtils.clamp((masterP - floorStart) / floorSpan, 0, 1);
        const eased = 1 - Math.pow(1 - rawT, 3);

        const sY = Math.max(0.0001, eased);
        const dropY = (1 - eased) * 0.35;

        dummy.position.set(0, y + floorHeight - 0.025 + dropY, 0);
        dummy.scale.set((w + 0.14) * eased, sY, (d + 0.14) * eased);
        dummy.updateMatrix();
        slabsRef.current.setMatrixAt(i, dummy.matrix);

        dummy.position.set(0, y + floorHeight * 0.5 + dropY, 0);
        dummy.scale.set(w, sY, d);
        dummy.updateMatrix();
        glassRef.current.setMatrixAt(i, dummy.matrix);

        dummy.position.set(0, y + floorHeight * 0.5 + dropY, 0);
        dummy.scale.set(w * 0.74, sY, d * 0.74);
        dummy.updateMatrix();
        coreLightRef.current.setMatrixAt(i, dummy.matrix);

        dummy.position.set(0, y + floorHeight * 0.5 + dropY, 0);
        dummy.scale.set((w + 0.08) * 1.002, sY, (d + 0.08) * 1.002);
        dummy.updateMatrix();
        wireRef.current.setMatrixAt(i, dummy.matrix);

        for (let c = 0; c < colNormOffsets.length; c++) {
          const [nx, nz] = colNormOffsets[c];
          dummy.position.set(nx * w, y + floorHeight * 0.5 + dropY, nz * d);
          dummy.scale.set(1, sY, 1);
          dummy.updateMatrix();
          columnsRef.current.setMatrixAt(colIdx++, dummy.matrix);
        }
      }

      slabsRef.current.instanceMatrix.needsUpdate = true;
      glassRef.current.instanceMatrix.needsUpdate = true;
      coreLightRef.current.instanceMatrix.needsUpdate = true;
      wireRef.current.instanceMatrix.needsUpdate = true;
      columnsRef.current.instanceMatrix.needsUpdate = true;
    }

    const solidPhase = THREE.MathUtils.smoothstep(masterP, 0.3, 1.0);
    materials.glass.opacity = THREE.MathUtils.lerp(0.08, 0.62, solidPhase);
    materials.wire.opacity = THREE.MathUtils.lerp(0.75, 0.0, solidPhase);

    const targetHover = hovered ? 1 : 0;
    hoverMixRef.current = THREE.MathUtils.lerp(hoverMixRef.current, targetHover, dt * 5);
    materials.innerCore.emissiveIntensity =
      THREE.MathUtils.lerp(0.04, 0.85, hoverMixRef.current) * solidPhase;

    if (groupRef.current) {
      groupRef.current.rotation.y += dt * TOWER_CONFIG.rotationSpeed;
    }

    if (craneJibRef.current) {
      craneJibRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.35) * 0.55 + 0.35;
    }
  });

  const handlePointerOver = (e) => {
    e.stopPropagation();
    setHovered(true);
    onHoverChange?.(true);
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    setHovered(false);
    onHoverChange?.(false);
  };

  return (
    <group
      ref={groupRef}
      position={[0, -totalHeight * 0.48, 0]}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Crisp Architectural Concrete Plinth */}
      <mesh position={[0, -0.14, 0]} receiveShadow>
        <boxGeometry args={[3.9, 0.28, 3.8]} />
        <meshStandardMaterial color="#18181b" roughness={0.65} metalness={0.2} />
      </mesh>
      <mesh position={[0, -0.01, 0]}>
        <boxGeometry args={[3.94, 0.025, 3.84]} />
        <meshStandardMaterial
          color="#FF5A00"
          emissive="#FF5A00"
          emissiveIntensity={hovered ? 0.6 : 0.15}
        />
      </mesh>

      <instancedMesh ref={slabsRef} args={[geometries.slab, materials.slab, totalFloors]} />
      <instancedMesh ref={coreLightRef} args={[geometries.innerCore, materials.innerCore, totalFloors]} />
      <instancedMesh ref={glassRef} args={[geometries.glass, materials.glass, totalFloors]} />
      <instancedMesh ref={wireRef} args={[geometries.wire, materials.wire, totalFloors]} />
      <instancedMesh
        ref={columnsRef}
        args={[geometries.column, materials.column, totalFloors * colNormOffsets.length]}
      />

      {/* Crown, Spire & Rooftop Crane */}
      <group position={[0, totalHeight, 0]}>
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[1.15, 0.28, 1.15]} />
          <meshStandardMaterial color="#18181b" metalness={0.5} roughness={0.35} />
        </mesh>

        <mesh position={[-0.25, 0.72, 0.2]}>
          <cylinderGeometry args={[0.02, 0.05, 1.1, 8]} />
          <meshStandardMaterial color="#52525b" metalness={0.85} roughness={0.2} />
        </mesh>

        <group position={[0.25, 0.28, -0.2]}>
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[0.1, 0.9, 0.1]} />
            <meshStandardMaterial color="#FF5A00" metalness={0.35} roughness={0.4} />
          </mesh>
          <group ref={craneJibRef} position={[0, 0.88, 0]}>
            <mesh position={[0.55, 0.04, 0]}>
              <boxGeometry args={[1.65, 0.07, 0.07]} />
              <meshStandardMaterial color="#FF5A00" metalness={0.35} roughness={0.35} />
            </mesh>
            <mesh position={[-0.35, 0.04, 0]}>
              <boxGeometry args={[0.28, 0.16, 0.18]} />
              <meshStandardMaterial color="#18181b" metalness={0.5} roughness={0.4} />
            </mesh>
            <mesh position={[1.05, -0.28, 0]}>
              <cylinderGeometry args={[0.009, 0.009, 0.56, 6]} />
              <meshBasicMaterial color="#18181b" />
            </mesh>
            <mesh position={[1.05, -0.58, 0]}>
              <boxGeometry args={[0.07, 0.07, 0.07]} />
              <meshStandardMaterial color="#FF5A00" />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

/**
 * Light-studio architectural massing blocks matching physical scale models.
 */
function SkylineContext() {
  const baseY = -(
    (TOWER_CONFIG.podiumFloors + TOWER_CONFIG.midFloors + TOWER_CONFIG.crownFloors) *
    TOWER_CONFIG.floorHeight
  ) * 0.48;

  return (
    <group position={[0, baseY, 0]}>
      {BG_BUILDINGS.map((b, index) => (
        <mesh key={index} position={[b.pos[0], b.size[1] / 2 - 0.28, b.pos[2]]}>
          <boxGeometry args={b.size} />
          <meshStandardMaterial
            color="#e4e4e7"
            roughness={0.85}
            metalness={0.05}
            transparent
            opacity={0.75}
          />
        </mesh>
      ))}
    </group>
  );
}

function CameraRig({ pointerRef }) {
  const { camera } = useThree();
  const introTimerRef = useRef(0);
  const targetVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    introTimerRef.current = Math.min(1, introTimerRef.current + dt / 2.4);
    const introEase = 1 - Math.pow(1 - introTimerRef.current, 3);

    const baseZ = THREE.MathUtils.lerp(13.8, 11.4, introEase);
    const baseY = THREE.MathUtils.lerp(3.6, 2.5, introEase);

    const px = pointerRef.current.x * 0.9;
    const py = pointerRef.current.y * 0.45;

    targetVec.set(3.2 + px, baseY + py, baseZ);
    camera.position.lerp(targetVec, dt * 3.0);
    camera.lookAt(0, 0.35, 0);
  });

  return null;
}

export function BuildingScene({ className = "", onHoverChange }) {
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = { x: nx, y: ny };
  };

  const totalH =
    (TOWER_CONFIG.podiumFloors + TOWER_CONFIG.midFloors + TOWER_CONFIG.crownFloors) *
    TOWER_CONFIG.floorHeight;
  const baseY = -totalH * 0.48 - 0.28;

  return (
    <div
      ref={containerRef}
      onMouseMove={handlePointerMove}
      data-cursor="3D"
      className={`relative h-full w-full ${className}`}
    >
      <Canvas
        shadows
        dpr={[1.5, 2]}
        frameloop={isInView ? "always" : "never"}
        camera={{ position: [3.2, 3.6, 13.8], fov: 35, near: 0.1, far: 80 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={["#f5f5f4", 18, 36]} />

        <ambientLight intensity={1.15} />
        <directionalLight position={[8, 14, 8]} intensity={2.0} color="#ffffff" />
        <directionalLight position={[-8, 6, -5]} intensity={0.9} color="#bfdbfe" />
        <pointLight position={[2, 4, 4]} intensity={0.6} color="#ffedd5" />

        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer form="rect" intensity={2.4} color="#ffffff" scale={[10, 4, 1]} position={[6, 5, 3]} />
            <Lightformer form="rect" intensity={1.6} color="#dbeafe" scale={[10, 4, 1]} position={[-6, 4, -4]} />
            <Lightformer form="rect" intensity={1.0} color="#fed7aa" scale={[6, 2, 1]} position={[0, -2, 5]} />
          </group>
        </Environment>

        <Suspense fallback={null}>
          <CameraRig pointerRef={pointerRef} />
          <ArchitecturalTower startAnimation={isInView} onHoverChange={onHoverChange} />
          <SkylineContext />

          <gridHelper args={[28, 28, "#a1a1aa", "#e4e4e7"]} position={[0, baseY + 0.01, 0]} />

          <ContactShadows
            position={[0, baseY, 0]}
            opacity={0.35}
            scale={14}
            blur={2.0}
            far={6}
            color="#0a0a0a"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

export { default as BuildingFallback } from "./BuildingFallback";

export default BuildingScene;
