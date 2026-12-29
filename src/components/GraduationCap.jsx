import { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Checks whether the browser supports WebGL rendering.
 */
function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Error boundary so any unexpected GPU/context failure gracefully renders the SVG fallback.
 */
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Refined SVG fallback graduation cap with subtle metallic gold tassel.
 */
function GraduationCapFallback() {
  return (
    <div className="cap-fallback" aria-hidden="true">
      <svg viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="capTopGrad" x1="40" y1="30" x2="260" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B3530" />
            <stop offset="52%" stopColor="#1E1B18" />
            <stop offset="100%" stopColor="#2F2924" />
          </linearGradient>
          <linearGradient id="capCrownGrad" x1="88" y1="90" x2="212" y2="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2B2520" />
            <stop offset="50%" stopColor="#181512" />
            <stop offset="100%" stopColor="#302923" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F0DFB8" />
            <stop offset="48%" stopColor="#C1A36D" />
            <stop offset="100%" stopColor="#8E7240" />
          </linearGradient>
        </defs>

        {/* Soft crown base */}
        <path
          d="M90 92 L90 132 C90 148 117 160 150 160 C183 160 210 148 210 132 L210 92 Z"
          fill="url(#capCrownGrad)"
          stroke="#433A32"
          strokeWidth="1"
        />
        <path
          d="M90 128 C115 148 185 148 210 128"
          stroke="url(#goldGrad)"
          strokeWidth="1.4"
          strokeOpacity="0.65"
        />

        {/* Diamond mortarboard */}
        <path
          d="M150 28 L272 72 L150 116 L28 72 Z"
          fill="url(#capTopGrad)"
          stroke="#4A4138"
          strokeWidth="1.2"
        />
        <path
          d="M150 32 L263 72 L150 112 L37 72 Z"
          stroke="rgba(216,195,154,0.22)"
          strokeWidth="1"
        />

        {/* Tassel and button */}
        <g className="cap-fallback__tassel">
          <path
            d="M150 72 Q196 78 232 90 L232 132"
            stroke="url(#goldGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="232" cy="133" r="4.5" fill="url(#goldGrad)" />
          <path
            d="M227 136 L223 162 C226 164 238 164 241 162 L237 136 Z"
            fill="url(#goldGrad)"
          />
        </g>
        <ellipse cx="150" cy="72" rx="8" ry="4.6" fill="url(#goldGrad)" />
      </svg>
    </div>
  );
}

/**
 * Custom 3D Mortarboard Geometry built with Three.js primitives and curved TubeGeometry.
 */
function MortarboardMesh({ reducedMotion }) {
  const capGroupRef = useRef(null);
  const tasselSwingRef = useRef(null);

  // Curved braided cord running from the center button over the right edge of the mortarboard
  const cordGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.25, 0),
      new THREE.Vector3(0.42, 0.23, 0.14),
      new THREE.Vector3(0.88, 0.2, 0.28),
      new THREE.Vector3(1.12, 0.15, 0.34),
      new THREE.Vector3(1.15, 0.04, 0.35),
      new THREE.Vector3(1.14, -0.18, 0.35),
    ]);
    return new THREE.TubeGeometry(curve, 36, 0.024, 12, false);
  }, []);

  // Slight bevelled square board geometry
  const boardGeometry = useMemo(() => {
    const size = 2.02;
    const shape = new THREE.Shape();
    const r = 0.045;
    shape.moveTo(-size / 2 + r, -size / 2);
    shape.lineTo(size / 2 - r, -size / 2);
    shape.quadraticCurveTo(size / 2, -size / 2, size / 2, -size / 2 + r);
    shape.lineTo(size / 2, size / 2 - r);
    shape.quadraticCurveTo(size / 2, size / 2, size / 2 - r, size / 2);
    shape.lineTo(-size / 2 + r, size / 2);
    shape.quadraticCurveTo(-size / 2, size / 2, -size / 2, size / 2 - r);
    shape.lineTo(-size / 2, -size / 2 + r);
    shape.quadraticCurveTo(-size / 2, -size / 2, -size / 2 + r, -size / 2);

    const extrudeSettings = {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.018,
      bevelSegments: 4,
    };

    const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geom.center();
    return geom;
  }, []);

  // Fine tassel strands arranged in a ring
  const strandAngles = useMemo(
    () => Array.from({ length: 12 }, (_, idx) => (idx / 12) * Math.PI * 2),
    []
  );

  useEffect(() => {
    return () => {
      cordGeometry.dispose();
      boardGeometry.dispose();
    };
  }, [cordGeometry, boardGeometry]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (!capGroupRef.current) return;

    if (reducedMotion) {
      capGroupRef.current.position.y = 0.08;
      capGroupRef.current.rotation.set(0.24, -0.52, -0.05);
      return;
    }

    // Gentle floating vertical motion & slow prestigious 3D rotation
    capGroupRef.current.position.y = Math.sin(t * 1.1) * 0.095 + 0.06;
    capGroupRef.current.rotation.y = Math.sin(t * 0.36) * 0.58 - 0.38;
    capGroupRef.current.rotation.x = 0.24 + Math.sin(t * 0.55) * 0.055;
    capGroupRef.current.rotation.z = -0.05 + Math.cos(t * 0.45) * 0.032;

    // Natural tassel pendulum sway
    if (tasselSwingRef.current) {
      tasselSwingRef.current.rotation.z = Math.sin(t * 1.35 + 0.4) * 0.09 + 0.04;
      tasselSwingRef.current.rotation.x = Math.cos(t * 1.1) * 0.05;
    }
  });

  return (
    <group ref={capGroupRef} scale={1.18}>
      {/* Mortarboard top plate */}
      <mesh
        geometry={boardGeometry}
        position={[0, 0.17, 0]}
        rotation={[Math.PI / 2, 0, Math.PI / 4]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#1D1A18"
          roughness={0.68}
          metalness={0.14}
        />
      </mesh>

      {/* Subtle gold trim accent beneath the mortarboard edge */}
      <mesh
        position={[0, 0.132, 0]}
        rotation={[Math.PI / 2, 0, Math.PI / 4]}
      >
        <boxGeometry args={[1.99, 1.99, 0.012]} />
        <meshStandardMaterial
          color="#C6A96B"
          roughness={0.34}
          metalness={0.78}
        />
      </mesh>

      {/* Skullcap / Crown */}
      <mesh position={[0, -0.21, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.66, 0.66, 48, 1, false]} />
        <meshStandardMaterial
          color="#191614"
          roughness={0.74}
          metalness={0.1}
        />
      </mesh>

      {/* Inner crown headband rim with subtle champagne-gold stitching */}
      <mesh position={[0, -0.52, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.66, 0.014, 12, 48]} />
        <meshStandardMaterial
          color="#C1A36D"
          roughness={0.3}
          metalness={0.85}
        />
      </mesh>

      {/* Center metallic gold button */}
      <mesh position={[0, 0.235, 0]} castShadow>
        <cylinderGeometry args={[0.105, 0.12, 0.06, 32]} />
        <meshStandardMaterial
          color="#D4B87F"
          roughness={0.22}
          metalness={0.92}
        />
      </mesh>
      <mesh position={[0, 0.268, 0]}>
        <sphereGeometry args={[0.055, 24, 16]} />
        <meshStandardMaterial
          color="#E6CFA0"
          roughness={0.18}
          metalness={0.95}
        />
      </mesh>

      {/* Draped gold cord */}
      <mesh geometry={cordGeometry} castShadow>
        <meshStandardMaterial
          color="#CFAF72"
          roughness={0.28}
          metalness={0.88}
        />
      </mesh>

      {/* Hanging tassel group anchored at cord tip */}
      <group ref={tasselSwingRef} position={[1.14, -0.18, 0.35]}>
        {/* Decorative gold knot / collar */}
        <mesh position={[0, -0.04, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.072, 0.11, 24]} />
          <meshStandardMaterial
            color="#D8BE86"
            roughness={0.24}
            metalness={0.9}
          />
        </mesh>
        <mesh position={[0, -0.1, 0]}>
          <torusGeometry args={[0.066, 0.016, 12, 24]} />
          <meshStandardMaterial
            color="#B59457"
            roughness={0.28}
            metalness={0.92}
          />
        </mesh>

        {/* Main tassel skirt core */}
        <mesh position={[0, -0.31, 0]} castShadow>
          <cylinderGeometry args={[0.052, 0.105, 0.38, 24]} />
          <meshStandardMaterial
            color="#C9A86A"
            roughness={0.34}
            metalness={0.82}
          />
        </mesh>

        {/* Fine individual silk-gold tassel strands */}
        {strandAngles.map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 0.078, -0.31, Math.sin(angle) * 0.078]}
            rotation={[Math.sin(angle) * 0.12, 0, -Math.cos(angle) * 0.12]}
          >
            <cylinderGeometry args={[0.01, 0.012, 0.41, 8]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#DFC690' : '#BFA065'}
              roughness={0.26}
              metalness={0.88}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/**
 * Interactive 3D Graduation Cap Canvas with graceful fallback for low-power/non-WebGL devices.
 */
export default function GraduationCap({ active = true }) {
  const [canRender3D] = useState(() =>
    typeof window !== 'undefined' ? supportsWebGL() : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mediaQuery) {
      const listener = (event) => setReducedMotion(event.matches);
      mediaQuery.addEventListener?.('change', listener);
      return () => mediaQuery.removeEventListener?.('change', listener);
    }
    return undefined;
  }, []);

  if (!canRender3D || !active) {
    return <GraduationCapFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<GraduationCapFallback />}>
      <div className="cap-stage__canvas-wrap" aria-hidden="true">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 1.05, 5.1], fov: 36 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          {/* Warm ivory & champagne-gold lighting rig */}
          <ambientLight intensity={0.75} color="#FFF8EC" />
          <directionalLight
            position={[4, 6, 4]}
            intensity={1.65}
            color="#FFF5E0"
            castShadow
            shadow-mapSize={[512, 512]}
          />
          <directionalLight
            position={[-4, 2, -2]}
            intensity={0.75}
            color="#E8D4AC"
          />
          <pointLight position={[1.8, 0.8, 2.2]} intensity={1.1} color="#F2DCAC" />

          {/* Procedural environment for realistic metallic gold reflection (no external HDR download) */}
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="ring"
              intensity={2.2}
              color="#FFF4DC"
              position={[0, 6, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={10}
            />
            <Lightformer
              form="rect"
              intensity={1.4}
              color="#D8C39A"
              position={[5, 2, 3]}
              rotation={[0, -Math.PI / 3, 0]}
              scale={[6, 4, 1]}
            />
            <Lightformer
              form="rect"
              intensity={0.9}
              color="#FFFFFF"
              position={[-5, 1, 2]}
              rotation={[0, Math.PI / 3, 0]}
              scale={[6, 4, 1]}
            />
          </Environment>

          <MortarboardMesh reducedMotion={reducedMotion} />

          {/* Subtle golden glowing sparkles around the floating cap */}
          {!reducedMotion && (
            <Sparkles
              count={26}
              scale={[3.8, 2.4, 2.2]}
              size={2.1}
              speed={0.28}
              opacity={0.62}
              color="#D8BE86"
            />
          )}
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
