import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { keyframes, sceneState, setPointer } from "../lib/scene-state";
import { usePrefersReducedMotion, useMediaQuery } from "../lib/motion";

/* ------------------------------------------------------------------ stage data */

const STAGES = 9;

const curve = {
  bladeRadius: [0.98, 2.35, 2.05, 1.5, 1.9, 1.32, 1.78, 1.16, 1.56],
  bladeY: [0, 0.28, -0.18, 0.02, 0.22, -0.1, 0.16, 0, 0.12],
  bladeTilt: [0.44, 0.92, 0.68, 0.34, 0.56, 0.2, 0.62, 0.3, 0.5],
  coreScale: [1, 0.8, 0.62, 0.56, 0.72, 0.5, 0.68, 0.44, 0.62],
  shardRadius: [1.8, 3.15, 2.75, 2.25, 2.6, 2.05, 2.45, 1.9, 2.25],
  shardY: [0, 0.62, -0.32, 0.22, 0.36, 0, 0.3, 0.1, 0.22],
  shardScale: [1, 1.5, 1.25, 1.85, 1.4, 2.15, 1.5, 1.15, 1.6],
  net: [0, 0.05, 0.1, 0.34, 0.12, 0.08, 0.13, 0.06, 0.16],
  camZ: [5.5, 6.8, 6.1, 6.7, 5.9, 6.3, 5.7, 6.9, 6.3],
  camY: [0, 0.42, -0.22, 0.1, 0.32, 0, 0.26, 0.1, 0.36],
  spin: [0.1, 0.13, 0.07, 0.11, 0.06, 0.09, 0.07, 0.05, 0.07],
  glow: [0.55, 0.35, 0.3, 0.62, 0.34, 0.4, 0.3, 0.26, 0.5],
};

const at = (arr: number[]) => keyframes(sceneState.stageSmooth / (STAGES - 1), arr);

/* --------------------------------------------------------------------- blades */

function Blades() {
  const group = useRef<THREE.Group>(null);
  const blades = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        index: i,
        angle: (i / 6) * Math.PI * 2,
        // alternating long ribbons and shorter inner arcs
        arc: i % 2 === 0 ? Math.PI * 1.15 : Math.PI * 0.72,
        tube: i % 2 === 0 ? 0.016 : 0.03,
        offset: i % 2 === 0 ? 0.16 : -0.1,
        tilt: (i % 2 === 0 ? 1 : -1) * (0.55 + (i % 3) * 0.12),
      })),
    [],
  );

  useFrame(() => {
    if (!group.current) return;
    const radius = at(curve.bladeRadius);
    const tiltBase = at(curve.bladeTilt);
    const yBase = at(curve.bladeY);
    const spin = at(curve.spin) * 0.35;

    group.current.children.forEach((child, i) => {
      const b = blades[i];
      const t = performance.now() * 0.00012 * spin;
      const angle = b.angle + t * (i % 2 === 0 ? 1 : -1);
      const r = radius + b.offset * 0.7;
      child.position.set(
        Math.cos(angle) * r * 0.92,
        yBase + Math.sin(angle * 2 + i) * 0.16,
        Math.sin(angle) * r * 0.92,
      );
      child.rotation.set(
        b.tilt * tiltBase,
        -angle + Math.PI * 0.5,
        Math.cos(angle) * 0.5 * tiltBase,
      );
      const s = 0.82 + radius * 0.14;
      child.scale.setScalar(s);
    });
  });

  return (
    <group ref={group}>
      {blades.map((b) => (
        <mesh key={b.index}>
          <torusGeometry args={[1, b.tube, 8, 72, b.arc]} />
          <meshStandardMaterial
            color="#b7bcc6"
            metalness={1}
            roughness={0.22}
            envMapIntensity={1.15}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ----------------------------------------------------------------------- core */

function Core() {
  const ref = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const s = at(curve.coreScale);
    ref.current.scale.setScalar(THREE.MathUtils.lerp(ref.current.scale.x, s, 0.06));
    ref.current.rotation.y += delta * 0.24;
    ref.current.rotation.x = Math.sin(performance.now() * 0.0002) * 0.24;

    if (glowRef.current) {
      const m = glowRef.current.material as THREE.MeshBasicMaterial;
      m.opacity = at(curve.glow) * 0.55;
    }
  });

  return (
    <group ref={ref}>
      <mesh castShadow>
        <icosahedronGeometry args={[0.6, 1]} />
        <meshStandardMaterial
          color="#b4b9c3"
          metalness={0.96}
          roughness={0.26}
          envMapIntensity={1.05}
          flatShading
        />
      </mesh>
      <mesh scale={0.55} ref={glowRef}>
        <icosahedronGeometry args={[0.6, 0]} />
        <meshBasicMaterial
          color="#5f7cf0"
          transparent
          opacity={0.26}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial color="#2a3550" wireframe transparent opacity={0.1} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------------- shards */

function Shards({ count }: { count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        return {
          phi,
          theta,
          size: 0.03 + Math.random() * 0.055,
          speed: 0.15 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
        };
      }),
    [count],
  );

  useFrame((state) => {
    if (!ref.current) return;
    const radius = at(curve.shardRadius);
    const spread = at(curve.shardScale);
    const yBase = at(curve.shardY);
    const time = state.clock.elapsedTime;

    seeds.forEach((s, i) => {
      const drift = time * s.speed * 0.12;
      const r = radius * (0.86 + (i % 7) * 0.02);
      const phi = s.phi + Math.sin(time * 0.2 + s.phase) * 0.12;
      const theta = s.theta + drift;

      dummy.position.set(
        Math.sin(phi) * Math.cos(theta) * r,
        Math.cos(phi) * r * 0.72 * (0.4 + spread * 0.16) + yBase,
        Math.sin(phi) * Math.sin(theta) * r,
      );
      dummy.rotation.set(time * s.speed, theta, phi);
      dummy.scale.setScalar(s.size * (1 + spread * 0.05));
      dummy.updateMatrix();
      ref.current!.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#aab0bb"
        metalness={0.95}
        roughness={0.28}
        envMapIntensity={1.05}
      />
    </instancedMesh>
  );
}

/* -------------------------------------------------------------------- network */

function Network() {
  const ref = useRef<THREE.Group>(null);
  const geometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(2.35, 1);
    const edges = new THREE.EdgesGeometry(geo);
    geo.dispose();
    return edges;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.06;
    ref.current.rotation.x = Math.sin(performance.now() * 0.00015) * 0.2;
    ref.current.scale.setScalar(0.7 + at(curve.net) * 0.7);
    const line = ref.current.children[0] as THREE.LineSegments;
    (line.material as THREE.LineBasicMaterial).opacity = at(curve.net);
  });

  return (
    <group ref={ref}>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial
          color="#7f9dff"
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

/* ----------------------------------------------------------------------- dust */

function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      positions[i * 3 + 1] = Math.cos(phi) * r * 0.6;
      positions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.014;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.16;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.02}
        sizeAttenuation
        color="#a7b2c6"
        transparent
        opacity={0.38}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* --------------------------------------------------------------------- camera */

function CameraRig() {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const damp = 1 - Math.pow(0.001, delta);
    const px = sceneState.pointerSmooth.x;
    const py = sceneState.pointerSmooth.y;

    const targetZ = at(curve.camZ) + Math.abs(px) * 0.18;
    const targetY = at(curve.camY) - py * 0.45;
    const targetX = px * 0.75;

    camera.position.x += (targetX - camera.position.x) * damp * 0.55;
    camera.position.y += (targetY - camera.position.y) * damp * 0.55;
    camera.position.z += (targetZ - camera.position.z) * damp * 0.4;

    look.current.set(px * 0.14, -py * 0.1, 0);
    camera.lookAt(look.current);
  });

  return null;
}

/* ------------------------------------------------------------------ sculpture */

function Sculpture({ mobile }: { mobile: boolean }) {
  const root = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!root.current) return;
    const px = sceneState.pointerSmooth.x;
    const py = sceneState.pointerSmooth.y;
    root.current.rotation.y = px * 0.34 + sceneState.stageSmooth * 0.06;
    root.current.rotation.x = py * 0.16;
    root.current.position.x = px * 0.22;
    root.current.position.y = -py * 0.14;
  });

  return (
    <>
      <color attach="background" args={["#080808"]} />
      <fog attach="fog" args={["#080808", 8, 20]} />

      <ambientLight intensity={0.26} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-4, 1.5, -2]} intensity={11} color="#5878ff" distance={12} decay={2} />
      <pointLight position={[3.5, -2, 3]} intensity={6} color="#ffd6b8" distance={10} decay={2} />

      <Environment resolution={mobile ? 64 : 128} frames={1}>
        <Lightformer intensity={1.7} position={[0, 5, -5]} scale={[10, 10, 1]} color="#d9dbe0" />
        <Lightformer intensity={1.1} position={[-5, 1, 2]} scale={[6, 10, 1]} color="#7f97e6" />
        <Lightformer intensity={0.8} position={[5, -1, 1]} scale={[6, 8, 1]} color="#c9b29b" />
        <Lightformer intensity={0.5} position={[0, -4, 3]} scale={[12, 4, 1]} color="#1e1e24" />
      </Environment>

      <group ref={root} position={[0, 0, 0]}>
        <Core />
        <Blades />
        <Network />
        <Shards count={mobile ? 16 : 34} />
      </group>

      <Dust count={mobile ? 260 : 780} />

      {!mobile && (
        <ContactShadows
          position={[0, -2.15, 0]}
          opacity={0.55}
          scale={12}
          blur={3.2}
          far={4.5}
          resolution={256}
          color="#000000"
        />
      )}

      <CameraRig />
    </>
  );
}

/* --------------------------------------------------------------------- canvas */

export default function Scene() {
  const reduced = usePrefersReducedMotion();
  const mobile = useMediaQuery("(max-width: 767px)");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    sceneState.reduced = reduced;
    if (reduced) return;
    const onMove = (e: PointerEvent) => setPointer(e.clientX, e.clientY);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const px = sceneState.pointer.x;
      const py = sceneState.pointer.y;
      sceneState.pointerSmooth.x += (px - sceneState.pointerSmooth.x) * 0.06;
      sceneState.pointerSmooth.y += (py - sceneState.pointerSmooth.y) * 0.06;
      const target = sceneState.stageTarget;
      sceneState.stageSmooth +=
        (target - sceneState.stageSmooth) * (reduced ? 1 : 0.055);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
      style={{
        background:
          "radial-gradient(120% 80% at 50% 40%, #101014 0%, #080808 55%, #050505 100%)",
      }}
    >
      <Canvas
        dpr={[1, mobile ? 1.3 : 1.75]}
        gl={{
          antialias: !mobile,
          powerPreference: "high-performance",
          alpha: false,
          stencil: false,
          depth: true,
        }}
        camera={{ fov: mobile ? 52 : 40, position: [0, 0, mobile ? 7.4 : 5.5], near: 0.1, far: 40 }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.02;
          setReady(true);
        }}
        className="h-full w-full"
        style={{ opacity: ready ? 1 : 0, transition: "opacity 1.2s ease" }}
      >
        <Sculpture mobile={mobile} />
      </Canvas>
    </div>
  );
}

