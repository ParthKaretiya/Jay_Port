import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/**
 * Procedural 3D Brilliant-Cut Diamond mesh:
 * - Precision faceted crown + girdle + pavilion constructed from custom radial geometry
 * - High-IOR refractive clearcoat crystal material + crisp CAD wireframe facet overlay
 * - Hover triggers subtle prism sparkle & accelerated inspection spin
 */
function BrilliantDiamond({ onHoverChange }) {
  const groupRef = useRef(null);
  const wireRef = useRef(null);
  const glintRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const hoverMixRef = useRef(0);

  // Build faceted diamond geometry (16-segment brilliant cut: table + crown + girdle + pavilion)
  const { diamondGeo, wireGeo } = useMemo(() => {
    const segs = 16;
    const crownH = 0.42;
    const girdleH = 0.07;
    const pavH = 1.05;
    const rTable = 0.62;
    const rGirdle = 1.08;

    const vertices = [];
    const pushTri = (a, b, c) => {
      vertices.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    };

    const tableCenter = [0, crownH + girdleH * 0.5, 0];
    const culet = [0, -pavH - girdleH * 0.5, 0];

    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;

      const t0 = [Math.cos(a0) * rTable, crownH + girdleH * 0.5, Math.sin(a0) * rTable];
      const t1 = [Math.cos(a1) * rTable, crownH + girdleH * 0.5, Math.sin(a1) * rTable];

      const gTop0 = [Math.cos(a0) * rGirdle, girdleH * 0.5, Math.sin(a0) * rGirdle];
      const gTop1 = [Math.cos(a1) * rGirdle, girdleH * 0.5, Math.sin(a1) * rGirdle];

      const gBot0 = [Math.cos(a0) * rGirdle, -girdleH * 0.5, Math.sin(a0) * rGirdle];
      const gBot1 = [Math.cos(a1) * rGirdle, -girdleH * 0.5, Math.sin(a1) * rGirdle];

      // Table cap
      pushTri(tableCenter, t1, t0);
      // Crown bevel
      pushTri(t0, t1, gTop1);
      pushTri(t0, gTop1, gTop0);
      // Girdle band
      pushTri(gTop0, gTop1, gBot1);
      pushTri(gTop0, gBot1, gBot0);
      // Pavilion cone
      pushTri(gBot0, gBot1, culet);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    geo.computeVertexNormals();

    const edges = new THREE.EdgesGeometry(geo, 12);
    return { diamondGeo: geo, wireGeo: edges };
  }, []);

  const crystalMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#e0f2fe",
        metalness: 0.1,
        roughness: 0.04,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
        reflectivity: 1,
        ior: 2.417, // Real diamond refractive index
        transparent: true,
        opacity: 0.88,
        flatShading: true,
        emissive: new THREE.Color("#2563eb"),
        emissiveIntensity: 0.06,
      }),
    []
  );

  const wireMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: "#0A0A0A",
        transparent: true,
        opacity: 0.35,
      }),
    []
  );

  useEffect(() => {
    return () => {
      diamondGeo.dispose();
      wireGeo.dispose();
      crystalMat.dispose();
      wireMat.dispose();
    };
  }, [diamondGeo, wireGeo, crystalMat, wireMat]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    hoverMixRef.current = THREE.MathUtils.lerp(hoverMixRef.current, hovered ? 1 : 0, dt * 6);

    if (groupRef.current) {
      const spinSpeed = THREE.MathUtils.lerp(0.45, 1.35, hoverMixRef.current);
      groupRef.current.rotation.y += dt * spinSpeed;
      groupRef.current.position.y = Math.sin(t * 1.6) * 0.08 + 0.18;
      groupRef.current.rotation.z = Math.sin(t * 0.8) * 0.06;
    }

    crystalMat.emissiveIntensity = THREE.MathUtils.lerp(0.05, 0.28, hoverMixRef.current);
    wireMat.opacity = THREE.MathUtils.lerp(0.28, 0.72, hoverMixRef.current);
    wireMat.color.set(hovered ? "#FF5A00" : "#0A0A0A");

    if (glintRef.current) {
      glintRef.current.position.x = Math.cos(t * 1.8) * 2.2;
      glintRef.current.position.z = Math.sin(t * 1.8) * 2.2;
    }
  });

  return (
    <group>
      {/* Orbiting prism glint light */}
      <pointLight ref={glintRef} position={[2, 1.5, 2]} intensity={2.2} color="#FF5A00" />

      <group
        ref={groupRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHoverChange?.(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          onHoverChange?.(false);
        }}
      >
        <mesh geometry={diamondGeo} material={crystalMat} castShadow />
        <lineSegments ref={wireRef} geometry={wireGeo} material={wireMat} scale={1.003} />
      </group>
    </group>
  );
}

export function DiamondScene({ className = "", onHoverChange }) {
  const containerRef = useRef(null);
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

  return (
    <div ref={containerRef} data-cursor="3D" className={`relative h-full w-full ${className}`}>
      <Canvas
        dpr={[1.5, 2]}
        frameloop={isInView ? "always" : "never"}
        camera={{ position: [0, 1.35, 3.6], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 6, 4]} intensity={2.4} color="#ffffff" />
        <directionalLight position={[-4, 3, -3]} intensity={1.4} color="#60a5fa" />

        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer form="rect" intensity={3.2} color="#ffffff" scale={[8, 2, 1]} position={[4, 4, 2]} />
            <Lightformer form="rect" intensity={2.2} color="#93c5fd" scale={[8, 2, 1]} position={[-4, 3, -3]} />
            <Lightformer form="ring" intensity={1.8} color="#ff8c42" scale={4} position={[0, -2, 3]} />
          </group>
        </Environment>

        <Suspense fallback={null}>
          <BrilliantDiamond onHoverChange={onHoverChange} />
          <ContactShadows
            position={[0, -1.15, 0]}
            opacity={0.3}
            scale={5}
            blur={2.0}
            far={3}
            color="#0a0a0a"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default DiamondScene;
