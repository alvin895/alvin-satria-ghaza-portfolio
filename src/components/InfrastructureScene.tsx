"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export interface WorkflowNode {
  id: string;
  label: string;
  detail: string;
  position: [number, number, number];
  code: string;
  status: "configured" | "planned";
}

export const WORKFLOW_NODES: WorkflowNode[] = [
  { id: "developer", label: "Developer", detail: "Alvin / ALSAGH", position: [-2.2, 1.35, 0], code: "01", status: "configured" },
  { id: "terminal", label: "Terminal", detail: "npm install / npm run dev", position: [0, 1.35, 0.05], code: "02", status: "configured" },
  { id: "code", label: "Code", detail: "TypeScript / React / Next.js", position: [2.2, 1.35, 0], code: "03", status: "configured" },
  { id: "github", label: "GitHub", detail: "Repository / version control", position: [2.2, 0, 0.05], code: "04", status: "configured" },
  { id: "cicd", label: "CI/CD", detail: "GitHub Actions", position: [0, 0, 0], code: "05", status: "configured" },
  { id: "build", label: "Build", detail: "Next.js production build", position: [-2.2, 0, 0.05], code: "06", status: "configured" },
  { id: "test", label: "Test", detail: "TypeScript / ESLint checks", position: [-2.2, -1.35, 0], code: "07", status: "configured" },
  { id: "run", label: "Run", detail: "Run application locally", position: [0, -1.35, 0.05], code: "08", status: "configured" },
  { id: "live", label: "Live Website", detail: "Portfolio displayed in browser", position: [2.2, -1.35, 0], code: "09", status: "configured" },
];

export default function InfrastructureScene({
  nodes,
  reducedMotion,
  onActive,
  onSelect,
}: {
  nodes: WorkflowNode[];
  reducedMotion: boolean;
  onActive: (node: WorkflowNode | null) => void;
  onSelect: (node: WorkflowNode) => void;
}) {
  return (
    <Canvas
      aria-hidden="true"
      camera={{ position: [0, 0, 7.2], fov: 42 }}
      dpr={[1, 1.25]}
      frameloop={reducedMotion ? "demand" : "always"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.85} />
      <pointLight position={[0, 2, 4]} color="#E5484D" intensity={2.2} />
      <CameraRig reducedMotion={reducedMotion} />
      <WorkflowScene nodes={nodes} reducedMotion={reducedMotion} onActive={onActive} onSelect={onSelect} />
    </Canvas>
  );
}

function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  useFrame((state, delta) => {
    if (reducedMotion) return;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, state.pointer.x * 0.18, 3.5, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, state.pointer.y * 0.12, 3.5, delta);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function WorkflowScene({
  nodes,
  reducedMotion,
  onActive,
  onSelect,
}: {
  nodes: WorkflowNode[];
  reducedMotion: boolean;
  onActive: (node: WorkflowNode | null) => void;
  onSelect: (node: WorkflowNode) => void;
}) {
  const width = useThree((state) => state.size.width);
  const compact = width < 430;

  return (
    <group scale={compact ? 0.78 : 1} position={[0, 0, 0]}>
      {nodes.slice(0, -1).map((node, index) => {
        const next = nodes[index + 1];
        if (!next) return null;
        const points = compact
          ? [node.position, next.position]
          : [node.position, [(node.position[0] + next.position[0]) / 2, (node.position[1] + next.position[1]) / 2 + 0.08, 0.08] as [number, number, number], next.position];
        return (
          <WorkflowConnection
            key={`${node.id}-${next.id}`}
            from={node.position}
            to={next.position}
            compact={compact}
            reducedMotion={reducedMotion}
            points={points}
            index={index}
          />
        );
      })}
      {nodes.map((node) => (
        <WorkflowNodeMesh
          key={node.id}
          node={node}
          compact={compact}
          reducedMotion={reducedMotion}
          onActive={onActive}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

function WorkflowNodeMesh({
  node,
  compact,
  reducedMotion,
  onActive,
  onSelect,
}: {
  node: WorkflowNode;
  compact: boolean;
  reducedMotion: boolean;
  onActive: (node: WorkflowNode | null) => void;
  onSelect: (node: WorkflowNode) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  useFrame(({ clock, pointer }, delta) => {
    if (!group.current) return;
    if (!reducedMotion) {
      group.current.position.y = THREE.MathUtils.damp(
        group.current.position.y,
        node.position[1] + Math.sin(clock.elapsedTime * 0.75 + Number(node.code)) * 0.035 + pointer.y * 0.018,
        4,
        delta
      );
      group.current.position.x = THREE.MathUtils.damp(
        group.current.position.x,
        node.position[0] + pointer.x * 0.018,
        4,
        delta
      );
    }
    const scale = hovered ? 1.12 : 1;
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, scale, 7, delta));
  });

  return (
    <group
      ref={group}
      position={node.position}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        onActive(node);
      }}
      onPointerOut={() => {
        setHovered(false);
        onActive(null);
      }}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(node);
        onActive(node);
      }}
    >
      <mesh>
        <boxGeometry args={[compact ? 0.82 : 0.92, compact ? 0.58 : 0.62, 0.08]} />
        <meshStandardMaterial
          color={hovered ? "#FFB0B4" : node.status === "planned" ? "#2A1518" : "#151B28"}
          emissive={hovered ? "#E5484D" : "#E5484D"}
          emissiveIntensity={hovered ? 0.7 : node.status === "planned" ? 0.12 : 0.28}
          metalness={0.2}
          roughness={0.46}
          wireframe
        />
      </mesh>
      <mesh position={[0, 0, -0.055]}>
        <planeGeometry args={[compact ? 0.72 : 0.82, compact ? 0.48 : 0.52]} />
        <meshBasicMaterial color="#08090D" transparent opacity={0.92} />
      </mesh>
      <mesh position={[0, 0, 0.07]} scale={hovered ? 1.18 : 1}>
        <circleGeometry args={[compact ? 0.075 : 0.085, 12]} />
        <meshBasicMaterial color={node.status === "planned" ? "#FFB3AE" : "#E5484D"} transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

function WorkflowConnection({
  from,
  to,
  compact,
  reducedMotion,
  points,
  index,
}: {
  from: [number, number, number];
  to: [number, number, number];
  compact: boolean;
  reducedMotion: boolean;
  points: [number, number, number][];
  index: number;
}) {
  const curve = useMemo(() => {
    if (compact) {
      return new THREE.LineCurve3(new THREE.Vector3(...from), new THREE.Vector3(...to));
    }
    return new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)));
  }, [compact, from, to, points]);
  const packet = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!packet.current) return;
    if (reducedMotion) {
      packet.current.visible = false;
      return;
    }
    const sequenceProgress = ((clock.elapsedTime % 5.4) / 5.4) * 8;
    const connectionProgress = sequenceProgress - index;
    packet.current.visible = connectionProgress >= 0 && connectionProgress <= 1;
    if (packet.current.visible) {
      packet.current.position.copy(curve.getPoint(connectionProgress));
    }
  });

  return (
    <>
      <mesh>
        <tubeGeometry args={[curve, compact ? 18 : 32, compact ? 0.012 : 0.008, 5, false]} />
        <meshBasicMaterial color="#E5484D" transparent opacity={0.38} depthWrite={false} />
      </mesh>
      <mesh ref={packet} visible={!reducedMotion}>
        <sphereGeometry args={[compact ? 0.035 : 0.045, 8, 8]} />
        <meshBasicMaterial color="#FFB3AE" toneMapped={false} />
      </mesh>
    </>
  );
}
