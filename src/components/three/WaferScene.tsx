'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';

const DIE_SIZE = 0.16;
const WAFER_RADIUS = 1.45;

function getDiePositions() {
  const dies: { x: number; z: number }[] = [];
  const cols = 16;
  const rows = 16;
  const scribeWidth = 0.01;
  const pitch = DIE_SIZE + scribeWidth;
  const offset = (cols - 1) * pitch / 2;
  
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const dx = c * pitch - offset;
      const dz = r * pitch - offset;
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist < WAFER_RADIUS - 0.1) {
        const rng = Math.sin(dx * 13.7 + dz * 7.3) * 0.5 + 0.5;
        if (rng > 0.08) dies.push({ x: dx, z: dz });
      }
    }
  }
  return dies;
}

function InstancedGroup({ 
  geometry, 
  material, 
  matrices 
}: { 
  geometry: THREE.BufferGeometry; 
  material: THREE.Material; 
  matrices: THREE.Matrix4[] 
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  useEffect(() => {
    if (meshRef.current) {
      matrices.forEach((mat, i) => {
        meshRef.current!.setMatrixAt(i, mat);
      });
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [matrices]);
  
  if (matrices.length === 0) return null;
  return <instancedMesh ref={meshRef} args={[geometry, material, matrices.length]} frustumCulled={false} />;
}

const matBase = new THREE.MeshPhysicalMaterial({ color: '#101015', metalness: 1.0, roughness: 0.1, transparent: true, opacity: 0.3, iridescence: 0.8, iridescenceIOR: 1.5 });
const matPads = new THREE.MeshPhysicalMaterial({ color: '#c0a040', metalness: 1.0, roughness: 0.2, transparent: true, opacity: 0.8 });
const matCores = new THREE.MeshPhysicalMaterial({ color: '#202030', metalness: 1.0, roughness: 0.2, transparent: true, opacity: 0.6, iridescence: 0.5, iridescenceIOR: 1.5 });
const matL1 = new THREE.MeshPhysicalMaterial({ color: '#303045', metalness: 1.0, roughness: 0.2, transparent: true, opacity: 0.6, iridescence: 0.6, iridescenceIOR: 1.5 });
const matL2 = new THREE.MeshPhysicalMaterial({ color: '#404060', metalness: 1.0, roughness: 0.2, transparent: true, opacity: 0.6, iridescence: 0.7, iridescenceIOR: 1.5 });
const matSram = new THREE.MeshPhysicalMaterial({ color: '#252540', metalness: 1.0, roughness: 0.2, transparent: true, opacity: 0.6, iridescence: 0.8, iridescenceIOR: 1.5 });
const matBus = new THREE.MeshPhysicalMaterial({ color: '#606080', metalness: 1.0, roughness: 0.1, transparent: true, opacity: 0.5, iridescence: 1.0, iridescenceIOR: 1.5 });
const matLogic = new THREE.MeshPhysicalMaterial({ color: '#302525', metalness: 1.0, roughness: 0.2, transparent: true, opacity: 0.6, iridescence: 0.5, iridescenceIOR: 1.5 });
const matIo = new THREE.MeshPhysicalMaterial({ color: '#253025', metalness: 1.0, roughness: 0.2, transparent: true, opacity: 0.6, iridescence: 0.5, iridescenceIOR: 1.5 });

export default function WaferScene({ scale = 0.7 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 0.3) * 0.015;
  });

  const silverMaterial = useMemo(() => ({
    color: '#d8d8e0', metalness: 0.98, roughness: 0.02, clearcoat: 1.0, 
    clearcoatRoughness: 0.003, reflectivity: 1.0, envMapIntensity: 7.0,
  }), []);

  // Pre-calculate all instance matrices for extreme performance
  const { mBase, mPads, mCores, mL1, mL2, mSram, mBus, mLogic, mIo, scribeGeo } = useMemo(() => {
    const dummy = new THREE.Object3D();
    
    const mBase: THREE.Matrix4[] = [];
    const mPads: THREE.Matrix4[] = [];
    const mCores: THREE.Matrix4[] = [];
    const mL1: THREE.Matrix4[] = [];
    const mL2: THREE.Matrix4[] = [];
    const mSram: THREE.Matrix4[] = [];
    const mBus: THREE.Matrix4[] = [];
    const mLogic: THREE.Matrix4[] = [];
    const mIo: THREE.Matrix4[] = [];
    
    const addDie = (dx: number, dz: number, isBottom: boolean) => {
      const yOffset = isBottom ? -0.04 - 0.01 : 0.01;
      const rotY = isBottom ? Math.PI : 0;
      const dieGroup = new THREE.Object3D();
      dieGroup.position.set(dx, yOffset, dz);
      dieGroup.rotation.y = rotY;
      dieGroup.updateMatrix();

      const addInst = (arr: THREE.Matrix4[], px: number, pz: number, sx: number, sz: number) => {
        dummy.position.set(px, 0.005, pz);
        dummy.rotation.set(-Math.PI/2, 0, 0);
        dummy.scale.set(sx, sz, 1);
        dummy.updateMatrix();
        const finalMat = new THREE.Matrix4().multiplyMatrices(dieGroup.matrix, dummy.matrix);
        arr.push(finalMat);
      };

      // Base
      dummy.position.set(0, 0.003, 0);
      dummy.rotation.set(-Math.PI/2, 0, 0);
      dummy.scale.set(DIE_SIZE, DIE_SIZE, 1);
      dummy.updateMatrix();
      mBase.push(new THREE.Matrix4().multiplyMatrices(dieGroup.matrix, dummy.matrix));

      // Architecture components
      const hs = DIE_SIZE / 2;
      const pad = 0.008, ioSize = 0.006, ioSpacing = 0.011, ioStart = -hs + 0.01;
      for (let i = 0; i < 8; i++) {
        const offset = ioStart + i * ioSpacing;
        addInst(mPads, offset, -hs + pad, ioSize, ioSize);
        addInst(mPads, offset, hs - pad, ioSize, ioSize);
        addInst(mPads, -hs + pad, offset, ioSize, ioSize);
        addInst(mPads, hs - pad, offset, ioSize, ioSize);
      }

      const coreW = 0.04, coreH = 0.038, coreGap = 0.012;
      addInst(mCores, -coreGap / 2, -coreGap / 2, coreW, coreH);
      addInst(mCores, coreGap / 2 + 0.002, -coreGap / 2, coreW, coreH);

      const l1W = 0.018, l1H = 0.035;
      addInst(mL1, -coreGap / 2 - coreW / 2 - l1W / 2 - 0.003, -coreGap / 2, l1W, l1H);
      addInst(mL1, coreGap / 2 + 0.002 + coreW / 2 + l1W / 2 + 0.003, -coreGap / 2, l1W, l1H);

      addInst(mL2, 0, 0, 0.1, 0.025);

      const sramW = 0.035, sramH = 0.022, sramGap = 0.008;
      for (let col = 0; col < 3; col++) {
        for (let row = 0; row < 2; row++) {
          addInst(mSram, -sramGap - sramW + col * (sramW + sramGap) + sramW / 2, 0.02 + row * (sramH + sramGap / 2), sramW, sramH);
        }
      }

      addInst(mBus, 0, -0.035, 0.12, 0.002);
      addInst(mBus, 0, 0.03, 0.13, 0.002);
      addInst(mBus, -0.04, -0.005, 0.002, 0.1);
      addInst(mBus, 0.04, -0.005, 0.002, 0.1);
      addInst(mBus, 0, -0.005, 0.002, 0.1);

      addInst(mLogic, 0, 0.055, 0.06, 0.015);
      addInst(mIo, 0, -0.058, 0.08, 0.012);
    };

    const dies = getDiePositions();
    dies.forEach(d => {
      addDie(d.x, d.z, false);
      addDie(d.x, d.z, true);
    });

    // Scribe lines (optimized into single LineSegments)
    const linePts: THREE.Vector3[] = [];
    const cols = 16, pitch = 0.17, offset = (cols - 1) * pitch / 2;
    for (let i = 0; i <= cols; i++) {
      const pos = i * pitch - offset;
      const maxDist = Math.sqrt(Math.max(0, WAFER_RADIUS * WAFER_RADIUS - pos * pos));
      if (maxDist > 0.1) {
        // Top
        linePts.push(new THREE.Vector3(pos, 0.01, -maxDist), new THREE.Vector3(pos, 0.01, maxDist));
        linePts.push(new THREE.Vector3(-maxDist, 0.01, pos), new THREE.Vector3(maxDist, 0.01, pos));
        // Bottom
        linePts.push(new THREE.Vector3(pos, -0.05, -maxDist), new THREE.Vector3(pos, -0.05, maxDist));
        linePts.push(new THREE.Vector3(-maxDist, -0.05, pos), new THREE.Vector3(maxDist, -0.05, pos));
      }
    }
    const scribeGeo = new THREE.BufferGeometry().setFromPoints(linePts);

    return { mBase, mPads, mCores, mL1, mL2, mSram, mBus, mLogic, mIo, scribeGeo };
  }, []);

  const planeGeo = useMemo(() => new THREE.PlaneGeometry(1, 1), []);

  return (
    <>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} minPolarAngle={0.2} maxPolarAngle={Math.PI / 2.0} dampingFactor={0.08} enableDamping />
      <group ref={groupRef} scale={scale} rotation={[-Math.PI / 3.5, 0, 0]}>
        <Environment files="https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/potsdamer_platz_1k.hdr" environmentIntensity={0.8} />
        <ambientLight intensity={0.2} />
        <directionalLight position={[5, 8, 5]} intensity={1.5} color="#e0e8ff" />
        <pointLight position={[0, 5, 0]} intensity={1} color="#c0c0ff" distance={12} />
        
        {/* Main Wafer Body */}
        <mesh>
          <cylinderGeometry args={[1.5, 1.5, 0.04, 64]} />
          <meshPhysicalMaterial color="#1a1a24" metalness={1.0} roughness={0.1} />
        </mesh>

        {/* Top Wafer Surface (Matte Iridescent) */}
        <mesh position={[0, 0.021, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.5, 64]} />
          <meshPhysicalMaterial 
            color="#1a1a24" 
            metalness={0.6} 
            roughness={0.5} 
            iridescence={1.0} 
            iridescenceIOR={1.5}
            iridescenceThicknessRange={[100, 800]}
            envMapIntensity={0.5} 
          />
        </mesh>

        {/* Bottom Wafer Surface (Matte Iridescent) */}
        <mesh position={[0, -0.021, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.5, 64]} />
          <meshPhysicalMaterial 
            color="#1a1a24" 
            metalness={0.6} 
            roughness={0.5} 
            iridescence={1.0} 
            iridescenceIOR={1.5}
            iridescenceThicknessRange={[100, 800]}
            envMapIntensity={0.5} 
          />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.5, 0.008, 12, 64]} />
          <meshPhysicalMaterial color="#f0f0f8" metalness={1.0} roughness={0.01} clearcoat={1} envMapIntensity={8} />
        </mesh>

        {/* Instanced Die Architectures */}
        <InstancedGroup geometry={planeGeo} material={matBase} matrices={mBase} />
        <InstancedGroup geometry={planeGeo} material={matPads} matrices={mPads} />
        <InstancedGroup geometry={planeGeo} material={matCores} matrices={mCores} />
        <InstancedGroup geometry={planeGeo} material={matL1} matrices={mL1} />
        <InstancedGroup geometry={planeGeo} material={matL2} matrices={mL2} />
        <InstancedGroup geometry={planeGeo} material={matSram} matrices={mSram} />
        <InstancedGroup geometry={planeGeo} material={matBus} matrices={mBus} />
        <InstancedGroup geometry={planeGeo} material={matLogic} matrices={mLogic} />
        <InstancedGroup geometry={planeGeo} material={matIo} matrices={mIo} />

        {/* Batched Scribe Lines */}
        <lineSegments geometry={scribeGeo} frustumCulled={false}>
          <lineBasicMaterial color="#909098" transparent opacity={0.3} />
        </lineSegments>

        {/* Notch */}
        <mesh position={[0, 0, -1.47]}>
          <boxGeometry args={[0.3, 0.04, 0.018]} />
          <meshPhysicalMaterial color="#d0d0d8" metalness={0.95} roughness={0.03} clearcoat={1} envMapIntensity={6} />
        </mesh>
      </group>
    </>
  );
}