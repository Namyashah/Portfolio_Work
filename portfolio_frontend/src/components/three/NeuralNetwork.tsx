import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const LAYERS = [4, 7, 9, 7, 3];
const BLUE = new THREE.Color("#287BFF");
const CYAN = new THREE.Color("#64D9FF");
const WHITE = new THREE.Color("#F5F7FA");

function buildGraph() {
  const nodes: THREE.Vector3[] = [];
  const layers: number[][] = [];
  LAYERS.forEach((n, l) => {
    const ids: number[] = [];
    for (let i = 0; i < n; i++) {
      nodes.push(new THREE.Vector3((l - (LAYERS.length - 1) / 2) * 2.1, (i - (n - 1) / 2) * 0.85, (Math.random() - 0.5) * 2));
      ids.push(nodes.length - 1);
    }
    layers.push(ids);
  });
  const edges: [number, number][] = [];
  for (let l = 0; l < layers.length - 1; l++)
    for (const a of layers[l]) for (const b of layers[l + 1]) if (Math.random() < 0.55) edges.push([a, b]);
  return { nodes, edges };
}

function Network({ animate, offsetX }: { animate: boolean; offsetX: number }) {
  const { nodes, edges } = useMemo(buildGraph, []);
  const group = useRef<THREE.Group>(null!);
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const lines = useRef<THREE.LineSegments>(null!);
  const hotLines = useRef<THREE.LineSegments>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const current = useMemo(() => nodes.map((n) => n.clone()), [nodes]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const linePos = useMemo(() => new Float32Array(edges.length * 6), [edges]);
  const hotEdges = useMemo(() => (hovered == null ? [] : edges.filter((e) => e.includes(hovered))), [hovered, edges]);
  const hotPos = useMemo(() => new Float32Array(Math.max(hotEdges.length, 1) * 6), [hotEdges]);

  useLayoutEffect(() => {
    const neighbours = new Set(hotEdges.flat());
    nodes.forEach((_, i) => mesh.current.setColorAt(i, i === hovered ? WHITE : neighbours.has(i) ? CYAN : BLUE));
    mesh.current.instanceColor!.needsUpdate = true;
  }, [hovered, hotEdges, nodes]);

  useFrame(({ clock, pointer }) => {
    const t = animate ? clock.elapsedTime : 0;
    nodes.forEach((b, i) => {
      current[i].set(b.x, b.y + Math.sin(t * 0.7 + i) * 0.12, b.z + Math.cos(t * 0.5 + i * 1.3) * 0.15);
      dummy.position.copy(current[i]);
      dummy.scale.setScalar(i === hovered ? 1.9 : 1);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.computeBoundingSphere();

    const fill = (arr: Float32Array, list: [number, number][]) =>
      list.forEach(([a, b], k) => { current[a].toArray(arr, k * 6); current[b].toArray(arr, k * 6 + 3); });
    fill(linePos, edges);
    lines.current.geometry.attributes.position.needsUpdate = true;
    if (hotLines.current && hotEdges.length) {
      fill(hotPos, hotEdges);
      hotLines.current.geometry.attributes.position.needsUpdate = true;
    }

    // Mouse parallax + slow drift
    const g = group.current;
    g.rotation.y += (pointer.x * 0.35 + Math.sin(t * 0.15) * 0.25 - g.rotation.y) * 0.04;
    g.rotation.x += (-pointer.y * 0.2 - g.rotation.x) * 0.04;
  });

  const onMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (e.instanceId !== undefined && e.instanceId !== hovered) setHovered(e.instanceId);
    document.body.style.cursor = "pointer";
  };
  const onOut = () => { setHovered(null); document.body.style.cursor = ""; };

  return (
    <group ref={group} position={[offsetX, 0, 0]}>
      <lineSegments ref={lines}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePos, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={BLUE} transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
      {hotEdges.length > 0 && (
        <lineSegments ref={hotLines} key={hovered ?? -1}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[hotPos, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color={CYAN} transparent opacity={0.9} blending={THREE.AdditiveBlending} depthWrite={false} />
        </lineSegments>
      )}
      <instancedMesh ref={mesh} args={[undefined, undefined, nodes.length]} onPointerMove={onMove} onPointerDown={onMove} onPointerOut={onOut}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

function Particles({ count, animate }: { count: number; animate: boolean }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < a.length; i++) a[i] = (Math.random() - 0.5) * (i % 3 === 2 ? 8 : 18);
    return a;
  }, [count]);
  useFrame((_, delta) => { if (animate) ref.current.rotation.y += delta * 0.015; });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.028} color={CYAN} transparent opacity={0.45} depthWrite={false} sizeAttenuation />
    </points>
  );
}

export default function NeuralNetwork({ reduced }: { reduced: boolean }) {
  const mobile = window.innerWidth < 768;
  return (
    <Canvas
      camera={{ position: [0, 0, mobile ? 14 : 9.5], fov: 50 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <AdaptiveDpr pixelated />
      <Network animate={!reduced} offsetX={mobile ? 0 : 3.2} />
      <Particles count={mobile ? 220 : 550} animate={!reduced} />
    </Canvas>
  );
}
