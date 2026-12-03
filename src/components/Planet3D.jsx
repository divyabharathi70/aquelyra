import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
function Planet() {
  const g = useRef();
  useFrame((_, d) => { g.current.rotation.y += d * 0.25; });
  return (
    <group ref={g}>
      <mesh><sphereGeometry args={[1.5, 64, 64]} /><meshStandardMaterial color="#087f8c" emissive="#0b3550" emissiveIntensity={0.6} roughness={0.35} metalness={0.2} /></mesh>
      <mesh scale={1.012}><sphereGeometry args={[1.5, 32, 32]} /><meshBasicMaterial color="#20d9d2" wireframe transparent opacity={0.18} /></mesh>
      <mesh scale={1.12}><sphereGeometry args={[1.5, 48, 48]} /><meshBasicMaterial color="#20d9d2" transparent opacity={0.08} /></mesh>
    </group>
  );
}
function Moon({ r, s, c, o }) {
  const m = useRef();
  useFrame(({ clock }) => { const t = clock.elapsedTime * s + o; m.current.position.set(Math.cos(t) * r, Math.sin(t) * 0.5, Math.sin(t) * r); });
  return <mesh ref={m}><sphereGeometry args={[0.14, 24, 24]} /><meshStandardMaterial color={c} emissive={c} emissiveIntensity={1} /></mesh>;
}
export default function Planet3D() {
  return (
    <Canvas camera={{ position: [0, 0, 5.2], fov: 45 }} dpr={[1, 1.5]} aria-label="Rotating 3D model of Aquelyra">
      <ambientLight intensity={0.5} /><pointLight position={[5, 3, 5]} intensity={60} color="#d8faff" /><pointLight position={[-5, -2, -3]} intensity={25} color="#8267e8" />
      <Planet /><Moon r={2.4} s={0.6} c="#d8faff" o={0} /><Moon r={2.9} s={0.4} c="#8267e8" o={2} /><Moon r={3.3} s={0.25} c="#20d9d2" o={4} />
    </Canvas>
  );
}
