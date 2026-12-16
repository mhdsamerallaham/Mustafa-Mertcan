import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function HumanoidModel() {
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = state.pointer.x;
    const py = state.pointer.y;

    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, px * 0.55, dt * 4);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -py * 0.25, dt * 4);
    }
    if (torsoRef.current) {
      torsoRef.current.rotation.y = THREE.MathUtils.lerp(torsoRef.current.rotation.y, px * 0.18, dt * 3);
      torsoRef.current.position.y = 1.18 + Math.sin(t * 1.8) * 0.014;
    }
    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = Math.sin(t * 1.4) * 0.06;
      leftArmRef.current.rotation.z = 0.08 + Math.sin(t * 0.9) * 0.025;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = -Math.sin(t * 1.4) * 0.06;
      rightArmRef.current.rotation.z = -0.08 - Math.sin(t * 0.9) * 0.025;
    }
    if (rootRef.current) {
      rootRef.current.rotation.y = Math.sin(t * 0.25) * 0.12;
    }
  });

  const shellMat = (
    <meshStandardMaterial color="#e8e4dc" roughness={0.28} metalness={0.35} />
  );
  const frameMat = (
    <meshStandardMaterial color="#141820" roughness={0.42} metalness={0.78} />
  );
  const jointMat = (
    <meshStandardMaterial color="#273244" roughness={0.3} metalness={0.88} />
  );
  const visorMat = (
    <meshStandardMaterial
      color="#071526"
      emissive="#2574cc"
      emissiveIntensity={1.6}
      roughness={0.12}
      metalness={0.9}
    />
  );

  return (
    <group ref={rootRef} position={[0, -0.95, 0]}>
      {/* Pelvis / Hip assembly */}
      <mesh position={[0, 0.92, 0]} castShadow>
        <boxGeometry args={[0.34, 0.16, 0.2]} />
        {frameMat}
      </mesh>

      {/* Left & Right Legs */}
      {[-0.12, 0.12].map((x, idx) => (
        <group key={idx} position={[x, 0.84, 0]}>
          {/* Hip joint */}
          <mesh castShadow>
            <sphereGeometry args={[0.065, 20, 20]} />
            {jointMat}
          </mesh>
          {/* Upper thigh */}
          <mesh position={[0, -0.22, 0]} castShadow>
            <capsuleGeometry args={[0.062, 0.26, 8, 16]} />
            {shellMat}
          </mesh>
          {/* Knee servo */}
          <mesh position={[0, -0.43, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.052, 0.052, 0.11, 20]} />
            {jointMat}
          </mesh>
          {/* Lower shin */}
          <mesh position={[0, -0.64, 0]} castShadow>
            <capsuleGeometry args={[0.052, 0.28, 8, 16]} />
            {frameMat}
          </mesh>
          {/* Ankle + Foot */}
          <mesh position={[0, -0.82, 0.04]} castShadow>
            <boxGeometry args={[0.11, 0.06, 0.22]} />
            {shellMat}
          </mesh>
        </group>
      ))}

      {/* Upper Torso Group */}
      <group ref={torsoRef} position={[0, 1.18, 0]}>
        {/* Spine column */}
        <mesh position={[0, -0.14, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.11, 0.24, 20]} />
          {frameMat}
        </mesh>

        {/* Sculpted Chest Armor */}
        <mesh position={[0, 0.12, 0.01]} castShadow>
          <boxGeometry args={[0.42, 0.34, 0.24]} />
          {shellMat}
        </mesh>

        {/* Prussian-blue chest telemetry core */}
        <mesh position={[0, 0.14, 0.132]}>
          <ringGeometry args={[0.036, 0.052, 32]} />
          <meshBasicMaterial color="#4b9ef0" side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.14, 0.13]}>
          <circleGeometry args={[0.032, 24]} />
          <meshBasicMaterial color="#0b284a" />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.34, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.062, 0.12, 20]} />
          {jointMat}
        </mesh>

        {/* Articulated Head */}
        <group ref={headRef} position={[0, 0.48, 0]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.105, 0.09, 12, 24]} />
            {shellMat}
          </mesh>
          {/* Optical Glass Visor */}
          <mesh position={[0, 0.01, 0.088]}>
            <boxGeometry args={[0.165, 0.068, 0.05]} />
            {visorMat}
          </mesh>
          {/* Side ear sensors */}
          {[-0.11, 0.11].map((ex, i) => (
            <mesh key={i} position={[ex, 0.01, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.028, 0.028, 0.02, 16]} />
              {jointMat}
            </mesh>
          ))}
        </group>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.27, 0.22, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.068, 20, 20]} />
            {jointMat}
          </mesh>
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.048, 0.2, 8, 16]} />
            {shellMat}
          </mesh>
          <mesh position={[0, -0.34, 0]} castShadow>
            <sphereGeometry args={[0.046, 16, 16]} />
            {jointMat}
          </mesh>
          <mesh position={[0, -0.5, 0.02]} castShadow>
            <capsuleGeometry args={[0.04, 0.2, 8, 16]} />
            {frameMat}
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.27, 0.22, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.068, 20, 20]} />
            {jointMat}
          </mesh>
          <mesh position={[0, -0.18, 0]} castShadow>
            <capsuleGeometry args={[0.048, 0.2, 8, 16]} />
            {shellMat}
          </mesh>
          <mesh position={[0, -0.34, 0]} castShadow>
            <sphereGeometry args={[0.046, 16, 16]} />
            {jointMat}
          </mesh>
          <mesh position={[0, -0.5, 0.02]} castShadow>
            <capsuleGeometry args={[0.04, 0.2, 8, 16]} />
            {frameMat}
          </mesh>
        </group>
      </group>

      {/* Studio architectural floor ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[0.72, 0.74, 64]} />
        <meshBasicMaterial color="#2574cc" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

export function DofHumanoidRobot() {
  return (
    <div className="relative h-[460px] w-full overflow-hidden border border-white/[0.08] bg-[#08090c] sm:h-[540px]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0.3, 0.35, 3.1], fov: 38 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#08090c']} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 5, 4]} intensity={1.8} color="#f5f1e8" castShadow />
        <directionalLight position={[-3, 2, -2]} intensity={1.4} color="#2f7fd1" />
        <pointLight position={[0, 1.5, 2]} intensity={0.9} color="#7bb8f5" />

        <HumanoidModel />
        <ContactShadows position={[0, -0.95, 0]} opacity={0.65} scale={4} blur={2.2} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2.6}
          maxPolarAngle={Math.PI / 1.85}
        />
      </Canvas>

      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#f2ede4]/55">
        <span>DOF TECH · İnsansı Robot Konsepti</span>
        <span>Sürükleyerek 360° inceleyin</span>
      </div>
    </div>
  );
}
