'use client';

import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Environment, Text } from '@react-three/drei';
import * as THREE from 'three';

/* ── Common Realistic Materials ── */
const matBlack = <meshStandardMaterial color="#181818" metalness={0.1} roughness={0.8} />;
const matDarkGrey = <meshStandardMaterial color="#333" metalness={0.2} roughness={0.7} />;
const matSilver = <meshStandardMaterial color="#c0c4c0" metalness={0.9} roughness={0.3} />;
const matGold = <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.4} />;
const matGreen = <meshStandardMaterial color="#1a6b35" metalness={0.1} roughness={0.8} />;
const matRed = <meshStandardMaterial color="#902020" metalness={0.1} roughness={0.8} />;
const matYellow = <meshStandardMaterial color="#e0b020" metalness={0.1} roughness={0.8} />;
const matBlue = <meshStandardMaterial color="#103090" metalness={0.1} roughness={0.8} />;
const matSilkscreen = <meshStandardMaterial color="#ffffff" roughness={0.9} />;
const matSolderMask = <meshPhysicalMaterial color="#005a22" roughness={0.4} metalness={0.1} clearcoat={0.8} clearcoatRoughness={0.3} />;
const matTrace = <meshPhysicalMaterial color="#006b29" roughness={0.4} metalness={0.1} clearcoat={0.8} clearcoatRoughness={0.3} />;

/* ── Interactive Wrapper (Engineering CAD UI) ── */
function QuadrantGroup({ children }: { children: React.ReactNode }) {
  return <group>{children}</group>;
}

function InteractiveComponent({ id, name, details, uses, position, children, selectedId, onSelect, label }: any) {
  const isSelected = selectedId === id;
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const targetY = isSelected ? position[1] + 0.3 : position[1];

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, delta * 5);
    }
  });

  return (
    <group position={position}>
      {/* Silkscreen Label placed on the board surface */}
      {label && (
        <Text
          position={[0, 0.026, 0.15]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={0.05}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
        >
          {label}
        </Text>
      )}
      
      <group 
        ref={groupRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(isSelected ? null : id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        {children}
        
        {hovered && !isSelected && (
          <Html position={[0, 0.35, 0]} center zIndexRange={[100, 0]} style={{ pointerEvents: 'none' }}>
            <div style={{
              background: '#222222',
              border: '1px solid #555555',
              padding: '4px 8px',
              borderRadius: '2px',
              color: '#ffffff',
              fontSize: '11px',
              fontFamily: 'monospace',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
            }}>
              Click here to know more
            </div>
          </Html>
        )}
        
        {isSelected && (
          <Html position={[0, 0.4, 0]} center zIndexRange={[100, 0]} style={{ pointerEvents: 'none' }}>
            <div style={{
              background: 'rgba(30, 30, 30, 0.95)',
              border: '1px solid #777777',
              borderTop: '3px solid #00aa55',
              padding: '16px',
              borderRadius: '4px',
              color: '#eeeeee',
              width: '280px',
              backdropFilter: 'blur(4px)',
              fontFamily: 'sans-serif',
              boxShadow: '0 10px 20px rgba(0,0,0,0.5)'
            }}>
              <h3 style={{ margin: '0 0 10px 0', color: '#ffffff', fontSize: '16px', fontFamily: 'monospace' }}>{label ? `[${label}] ` : ''}{name}</h3>
              <p style={{ margin: '0 0 8px 0', fontSize: '13px', lineHeight: '1.4' }}><strong style={{color:'#aaaaaa'}}>Spec:</strong> {details}</p>
              <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.4' }}><strong style={{color:'#aaaaaa'}}>Function:</strong> {uses}</p>
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

/* ── Solder Pads (Added under components) ── */
function SolderPad({ args, position, rot = 0 }: { args: [number, number], position: [number, number, number], rot?: number }) {
  return (
    <mesh position={[position[0], 0.0261, position[2]]} rotation={[-Math.PI / 2, 0, rot]}>
      <planeGeometry args={args} />
      {matSilver}
    </mesh>
  );
}

/* ── ACTIVE COMPONENTS ── */
function BGAPackage({ size }: { size: [number, number, number] }) {
  return (
    <group>
      {/* Silkscreen outline */}
      <mesh position={[0, 0.026, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <ringGeometry args={[Math.max(size[0], size[2])/2 + 0.02, Math.max(size[0], size[2])/2 + 0.03, 4, 1, Math.PI/4]} />
        {matSilkscreen}
      </mesh>
      
      {/* Substrate */}
      <mesh position={[0, 0.032, 0]}><boxGeometry args={[size[0] + 0.04, 0.01, size[2] + 0.04]} />{matDarkGrey}</mesh>
      {/* Die / Lid */}
      <mesh position={[0, 0.032 + size[1] / 2 + 0.005, 0]}><boxGeometry args={[size[0], size[1], size[2]]} />{matBlack}</mesh>
      {/* Metallic heat spreader */}
      <mesh position={[0, 0.032 + size[1] + 0.007, 0]}><boxGeometry args={[size[0] + 0.02, 0.005, size[2] + 0.02]} />{matSilver}</mesh>
      
      {/* Pin 1 dot */}
      <mesh position={[-size[0]/2 - 0.01, 0.032 + size[1] + 0.01, -size[2]/2 - 0.01]} rotation={[-Math.PI/2, 0, 0]}>
        <circleGeometry args={[0.02, 16]} />
        {matSilkscreen}
      </mesh>
    </group>
  );
}

function QFPChip({ size }: { size: [number, number, number] }) {
  return (
    <group>
      <mesh position={[0, 0.03 + size[1] / 2, 0]}><boxGeometry args={size} />{matBlack}</mesh>
      {/* Pin 1 indicator */}
      <mesh position={[-size[0] / 2 + 0.03, 0.031 + size[1], -size[2] / 2 + 0.03]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.015, 12]} />
        {matDarkGrey}
      </mesh>
      {/* Solder Pads on 4 sides */}
      <SolderPad args={[size[0] + 0.04, 0.02]} position={[0, 0, size[2]/2 + 0.01]} />
      <SolderPad args={[size[0] + 0.04, 0.02]} position={[0, 0, -size[2]/2 - 0.01]} />
      <SolderPad args={[0.02, size[2] + 0.04]} position={[size[0]/2 + 0.01, 0, 0]} />
      <SolderPad args={[0.02, size[2] + 0.04]} position={[-size[0]/2 - 0.01, 0, 0]} />
    </group>
  );
}

function OpAmp({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.03, 0]}><boxGeometry args={[0.08, 0.02, 0.1]} />{matBlack}</mesh>
      <mesh position={[-0.02, 0.041, -0.03]} rotation={[-Math.PI/2, 0, 0]}><circleGeometry args={[0.008, 12]} />{matSilkscreen}</mesh>
      {/* Pads */}
      <SolderPad args={[0.12, 0.1]} position={[0, 0, 0]} />
    </group>
  );
}

function VoltageRegulator({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.05, 0.01]}><boxGeometry args={[0.15, 0.05, 0.05]} />{matBlack}</mesh>
      <mesh position={[0, 0.05, -0.02]}><boxGeometry args={[0.15, 0.05, 0.01]} />{matSilver}</mesh>
      {[-0.05, 0, 0.05].map((x, i) => (
        <group key={i}>
          <mesh position={[x, 0.03, 0.01]}><boxGeometry args={[0.015, 0.04, 0.015]} />{matSilver}</mesh>
          <SolderPad args={[0.03, 0.03]} position={[x, 0, 0.01]} />
        </group>
      ))}
    </group>
  );
}

function Transistor({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.04, 0]}><boxGeometry args={[0.05, 0.04, 0.02]} />{matBlack}</mesh>
      {[-0.015, 0, 0.015].map((x, i) => (
        <group key={i}>
          <mesh position={[x, 0.03, 0.015]}><boxGeometry args={[0.005, 0.02, 0.01]} />{matSilver}</mesh>
          <SolderPad args={[0.015, 0.02]} position={[x, 0, 0.015]} />
        </group>
      ))}
    </group>
  );
}

function Diode({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.03, 0]} rotation={[0, 0, Math.PI/2]}><cylinderGeometry args={[0.02, 0.02, 0.1]} />{matBlack}</mesh>
      {/* Cathode Stripe */}
      <mesh position={[0.035, 0.03, 0]} rotation={[0, 0, Math.PI/2]}><cylinderGeometry args={[0.021, 0.021, 0.01]} />{matSilver}</mesh>
      <SolderPad args={[0.04, 0.04]} position={[-0.05, 0, 0]} />
      <SolderPad args={[0.04, 0.04]} position={[0.05, 0, 0]} />
    </group>
  );
}

/* ── PASSIVE COMPONENTS ── */
function SMDResistor({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.03, 0]}><boxGeometry args={[0.06, 0.01, 0.03]} />{matBlack}</mesh>
      {/* Terminals */}
      <mesh position={[-0.03, 0.03, 0]}><boxGeometry args={[0.01, 0.012, 0.032]} />{matSilver}</mesh>
      <mesh position={[0.03, 0.03, 0]}><boxGeometry args={[0.01, 0.012, 0.032]} />{matSilver}</mesh>
      <SolderPad args={[0.03, 0.04]} position={[-0.035, 0, 0]} />
      <SolderPad args={[0.03, 0.04]} position={[0.035, 0, 0]} />
    </group>
  );
}

function SMDCapacitor({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.03, 0]}><boxGeometry args={[0.045, 0.02, 0.035]} />{matGold}</mesh>
      <mesh position={[-0.022, 0.03, 0]}><boxGeometry args={[0.01, 0.022, 0.037]} />{matSilver}</mesh>
      <mesh position={[0.022, 0.03, 0]}><boxGeometry args={[0.01, 0.022, 0.037]} />{matSilver}</mesh>
      <SolderPad args={[0.03, 0.04]} position={[-0.025, 0, 0]} />
      <SolderPad args={[0.03, 0.04]} position={[0.025, 0, 0]} />
    </group>
  );
}

function RadialCapacitor({ rot = 0, size = 1 }: { rot?: number; size?: number }) {
  return (
    <group rotation={[0, rot, 0]} scale={size}>
      {/* Silkscreen Circle */}
      <mesh position={[0, 0.026, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <ringGeometry args={[0.06, 0.065, 32]} />
        {matSilkscreen}
      </mesh>
      <mesh position={[0, 0.13, 0]}><cylinderGeometry args={[0.06, 0.06, 0.2]} />{matBlue}</mesh>
      {/* Metal top with cross */}
      <mesh position={[0, 0.23, 0]}><cylinderGeometry args={[0.05, 0.05, 0.01]} />{matSilver}</mesh>
      <SolderPad args={[0.03, 0.03]} position={[-0.02, 0, 0]} />
      <SolderPad args={[0.03, 0.03]} position={[0.02, 0, 0]} />
    </group>
  );
}

function SMDInductor({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.03, 0]}><boxGeometry args={[0.06, 0.03, 0.06]} />{matDarkGrey}</mesh>
      <mesh position={[0, 0.045, 0]} rotation={[Math.PI/2, 0, 0]}><cylinderGeometry args={[0.02, 0.02, 0.062]} />{matGold}</mesh>
      <SolderPad args={[0.07, 0.07]} position={[0, 0, 0]} />
    </group>
  );
}

function Transformer({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.026, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <ringGeometry args={[0.12, 0.13, 4, 1, Math.PI/4]} />
        {matSilkscreen}
      </mesh>
      <mesh position={[0, 0.04, 0]}><boxGeometry args={[0.25, 0.03, 0.25]} />{matBlack}</mesh>
      <mesh position={[0, 0.13, 0]}><boxGeometry args={[0.22, 0.16, 0.22]} />{matYellow}</mesh>
      <mesh position={[0, 0.13, 0]}><boxGeometry args={[0.24, 0.18, 0.1]} />{matDarkGrey}</mesh>
    </group>
  );
}

function Potentiometer({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.06, 0]}><boxGeometry args={[0.1, 0.08, 0.1]} />{matBlue}</mesh>
      <mesh position={[0, 0.12, 0]}><cylinderGeometry args={[0.02, 0.02, 0.04]} />{matSilver}</mesh>
      <mesh position={[0, 0.14, 0]}><boxGeometry args={[0.04, 0.01, 0.01]} />{matBlack}</mesh>
      <SolderPad args={[0.04, 0.04]} position={[-0.03, 0, -0.05]} />
      <SolderPad args={[0.04, 0.04]} position={[0, 0, -0.05]} />
      <SolderPad args={[0.04, 0.04]} position={[0.03, 0, -0.05]} />
    </group>
  );
}

/* ── TIMING & FREQUENCY ── */
function Oscillator({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.03, 0]}><boxGeometry args={[0.08, 0.02, 0.04]} />{matSilver}</mesh>
      <SolderPad args={[0.03, 0.04]} position={[-0.04, 0, 0]} />
      <SolderPad args={[0.03, 0.04]} position={[0.04, 0, 0]} />
    </group>
  );
}

function CeramicResonator({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.06, 0]}><boxGeometry args={[0.06, 0.06, 0.02]} />{matBlue}</mesh>
      {[-0.02, 0, 0.02].map((x, i) => (
        <group key={i}>
          <mesh position={[x, 0.03, 0]}><cylinderGeometry args={[0.005, 0.005, 0.03]} />{matSilver}</mesh>
          <SolderPad args={[0.02, 0.02]} position={[x, 0, 0]} />
        </group>
      ))}
    </group>
  );
}

/* ── CIRCUIT PROTECTION ── */
function Fuse({ rot = 0 }: { rot?: number }) {
  const glassMat = <meshPhysicalMaterial color="#ffffff" transparent opacity={0.4} roughness={0.1} clearcoat={1} transmission={0.9} thickness={0.01} />;
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.04, 0]} rotation={[0, 0, Math.PI/2]}><cylinderGeometry args={[0.015, 0.015, 0.1]} />{glassMat}</mesh>
      <mesh position={[0, 0.04, 0]} rotation={[0, 0, Math.PI/2]}><cylinderGeometry args={[0.002, 0.002, 0.09]} />{matSilver}</mesh>
      <mesh position={[-0.045, 0.04, 0]} rotation={[0, 0, Math.PI/2]}><cylinderGeometry args={[0.016, 0.016, 0.02]} />{matSilver}</mesh>
      <mesh position={[0.045, 0.04, 0]} rotation={[0, 0, Math.PI/2]}><cylinderGeometry args={[0.016, 0.016, 0.02]} />{matSilver}</mesh>
      <SolderPad args={[0.03, 0.03]} position={[-0.045, 0, 0]} />
      <SolderPad args={[0.03, 0.03]} position={[0.045, 0, 0]} />
    </group>
  );
}

function TVSDiode({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.04, 0]}><boxGeometry args={[0.07, 0.03, 0.05]} />{matBlack}</mesh>
      <SolderPad args={[0.03, 0.05]} position={[-0.035, 0, 0]} />
      <SolderPad args={[0.03, 0.05]} position={[0.035, 0, 0]} />
    </group>
  );
}

function Varistor({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI/2, 0, 0]}><cylinderGeometry args={[0.04, 0.04, 0.015]} />{matBlue}</mesh>
      <mesh position={[-0.015, 0.04, 0]}><cylinderGeometry args={[0.005, 0.005, 0.08]} />{matSilver}</mesh>
      <mesh position={[0.015, 0.04, 0]}><cylinderGeometry args={[0.005, 0.005, 0.08]} />{matSilver}</mesh>
      <SolderPad args={[0.02, 0.02]} position={[-0.015, 0, 0]} />
      <SolderPad args={[0.02, 0.02]} position={[0.015, 0, 0]} />
    </group>
  );
}

/* ── CONNECTORS & INTERFACES ── */
function Connectors() {
  return (
    <group>
      {/* Silkscreen Outlines */}
      <mesh position={[-1.2, 0.026, -0.8]} rotation={[-Math.PI/2, 0, 0]}>
        <ringGeometry args={[0.15, 0.16, 4, 1, Math.PI/4]} />
        {matSilkscreen}
      </mesh>
      <mesh position={[-0.6, 0.026, -0.9]} rotation={[-Math.PI/2, 0, 0]}>
        <ringGeometry args={[0.18, 0.19, 4, 1, Math.PI/4]} />
        {matSilkscreen}
      </mesh>
      
      {/* DC Barrel Jack */}
      <mesh position={[-1.2, 0.08, -0.8]}><boxGeometry args={[0.3, 0.12, 0.4]} />{matBlack}</mesh>
      {/* USB Port */}
      <mesh position={[-0.6, 0.07, -0.9]}><boxGeometry args={[0.4, 0.1, 0.3]} />{matSilver}</mesh>
    </group>
  );
}

function PinHeader({ pins, rot = 0 }: { pins: number; rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.05, 0]}><boxGeometry args={[pins * 0.1, 0.05, 0.1]} />{matBlack}</mesh>
      {Array.from({ length: pins }).map((_, i) => (
        <group key={i}>
          <mesh position={[-((pins-1)/2)*0.1 + i*0.1, 0.07, 0]}><cylinderGeometry args={[0.012, 0.012, 0.15]} />{matSilver}</mesh>
          <SolderPad args={[0.04, 0.04]} position={[-((pins-1)/2)*0.1 + i*0.1, 0, 0]} />
        </group>
      ))}
    </group>
  );
}

function TerminalBlock({ pins = 2, rot = 0 }: { pins?: number; rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.08, 0]}><boxGeometry args={[pins * 0.15, 0.12, 0.15]} />{matGreen}</mesh>
      {Array.from({ length: pins }).map((_, i) => (
        <group key={i}>
          <mesh position={[-((pins-1)/2)*0.15 + i*0.15, 0.14, 0]}><cylinderGeometry args={[0.02, 0.02, 0.02]} />{matSilver}</mesh>
          <SolderPad args={[0.06, 0.06]} position={[-((pins-1)/2)*0.15 + i*0.15, 0, 0]} />
        </group>
      ))}
    </group>
  );
}

/* ── UI & INDICATION ── */
function LED({ rot = 0, color = "#ff2020" }: { rot?: number; color?: string }) {
  const ledMat = <meshPhysicalMaterial color={color} roughness={0.2} clearcoat={1} transmission={0.5} thickness={0.05} />;
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.026, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <ringGeometry args={[0.03, 0.035, 16]} />
        {matSilkscreen}
      </mesh>
      <mesh position={[0, 0.06, 0]}><cylinderGeometry args={[0.02, 0.02, 0.04]} />{ledMat}</mesh>
      <mesh position={[0, 0.08, 0]}><sphereGeometry args={[0.02]} />{ledMat}</mesh>
      <SolderPad args={[0.02, 0.02]} position={[-0.01, 0, 0]} />
      <SolderPad args={[0.02, 0.02]} position={[0.01, 0, 0]} />
    </group>
  );
}

function PushButton({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.04, 0]}><boxGeometry args={[0.08, 0.03, 0.08]} />{matDarkGrey}</mesh>
      <mesh position={[0, 0.06, 0]}><cylinderGeometry args={[0.025, 0.025, 0.015]} />{matBlack}</mesh>
      <SolderPad args={[0.02, 0.02]} position={[-0.04, 0, -0.04]} />
      <SolderPad args={[0.02, 0.02]} position={[0.04, 0, -0.04]} />
      <SolderPad args={[0.02, 0.02]} position={[-0.04, 0, 0.04]} />
      <SolderPad args={[0.02, 0.02]} position={[0.04, 0, 0.04]} />
    </group>
  );
}

function DIPSwitch({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.04, 0]}><boxGeometry args={[0.15, 0.04, 0.08]} />{matRed}</mesh>
      {[-0.04, 0, 0.04].map((x, i) => (
        <mesh key={i} position={[x, 0.06, 0]}><boxGeometry args={[0.015, 0.01, 0.03]} />{matSilkscreen}</mesh>
      ))}
      <SolderPad args={[0.16, 0.1]} position={[0, 0, 0]} />
    </group>
  );
}

function Buzzer({ rot = 0 }: { rot?: number }) {
  return (
    <group rotation={[0, rot, 0]}>
      <mesh position={[0, 0.026, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <ringGeometry args={[0.085, 0.09, 32]} />
        {matSilkscreen}
      </mesh>
      <mesh position={[0, 0.06, 0]}><cylinderGeometry args={[0.08, 0.08, 0.08]} />{matBlack}</mesh>
      <mesh position={[0, 0.101, 0]}><cylinderGeometry args={[0.02, 0.02, 0.001]} />{matDarkGrey}</mesh>
    </group>
  );
}

/* ── WIRING TRACES ── */
function TraceLine({ start, end }: { start: [number, number], end: [number, number] }) {
  const length = Math.hypot(end[0] - start[0], end[1] - start[1]);
  const angle = Math.atan2(end[1] - start[1], end[0] - start[0]);
  const posX = (start[0] + end[0]) / 2;
  const posZ = (start[1] + end[1]) / 2;
  return (
    <mesh position={[posX, 0.026, posZ]} rotation={[0, -angle, 0]}>
      <boxGeometry args={[length, 0.001, 0.012]} />
      {matTrace}
    </mesh>
  );
}

/* ── VIAS ── */
function BoardVias() {
  const vias = useMemo(() => {
    const v: [number, number][] = [];
    let seed = 12345;
    const random = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for(let i=0; i<150; i++) {
      v.push([
        (random() - 0.5) * 3.0,
        (random() - 0.5) * 2.0
      ]);
    }
    return v;
  }, []);

  return (
    <group>
      {vias.map((pos, i) => (
        <mesh key={i} position={[pos[0], 0.025, pos[1]]} rotation={[-Math.PI/2, 0, 0]}>
          <ringGeometry args={[0.006, 0.012, 8]} />
          {matSilver}
        </mesh>
      ))}
    </group>
  );
}

export default function PCBScene({ scale = 1.2 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  
  const getQuadrant = (x: number, z: number) => {
    if (x < 0 && z < 0) return 'TL';
    if (x >= 0 && z < 0) return 'TR';
    if (x < 0 && z >= 0) return 'BL';
    return 'BR';
  };

  const quadrants: Record<string, React.ReactNode[]> = { TL: [], TR: [], BL: [], BR: [] };

  const add = (x: number, z: number, node: React.ReactNode, key: string) => {
    quadrants[getQuadrant(x, z)].push(<group key={key}>{node}</group>);
  };

  const boardSize = { x: 3.2, y: 0.05, z: 2.2 };

  // 2. SMPS Block (Switched-Mode Power Supply)
  const smpsX = 1.0;
  const smpsZ = -0.6;
  add(smpsX, smpsZ, 
    <InteractiveComponent id="smps_trans" label="T1" name="SMPS Transformer" details="Step-down high-frequency transformer." uses="Isolates and changes voltage levels efficiently." position={[smpsX, 0, smpsZ]} selectedId={selectedId} onSelect={setSelectedId}>
      <Transformer />
    </InteractiveComponent>, 'smps_trans');
  add(smpsX - 0.3, smpsZ - 0.2, 
    <InteractiveComponent id="smps_cap1" label="C1" name="Filter Capacitor" details="High-capacity electrolytic capacitor." uses="Smooths the DC output to remove ripple." position={[smpsX - 0.3, 0, smpsZ - 0.2]} selectedId={selectedId} onSelect={setSelectedId}>
      <RadialCapacitor size={1.5} />
    </InteractiveComponent>, 'smps_cap1');
  add(smpsX + 0.3, smpsZ + 0.2, 
    <InteractiveComponent id="smps_vreg" label="VR1" name="Voltage Regulator" details="Linear or switching regulator (TO-220)." uses="Maintains a stable output voltage." position={[smpsX + 0.3, 0, smpsZ + 0.2]} selectedId={selectedId} onSelect={setSelectedId}>
      <VoltageRegulator rot={Math.PI} />
    </InteractiveComponent>, 'smps_vreg');
  add(smpsX + 0.4, smpsZ - 0.2, 
    <InteractiveComponent id="smps_ind" label="L1" name="Power Inductor" details="Magnetic coil." uses="Stores energy and filters high-frequency noise." position={[smpsX + 0.4, 0, smpsZ - 0.2]} selectedId={selectedId} onSelect={setSelectedId}>
      <SMDInductor />
    </InteractiveComponent>, 'smps_ind');

  // 3. Central Processing
  add(0, 0, 
    <InteractiveComponent id="cpu" label="U1" name="Main Microcontroller" details="High-performance SoC." uses="Acts as the brain to execute programmed code." position={[0, 0, 0]} selectedId={selectedId} onSelect={setSelectedId}>
      <BGAPackage size={[0.55, 0.04, 0.55]} />
    </InteractiveComponent>, 'cpu');

  add(-0.5, 0, 
    <InteractiveComponent id="osc" label="Y1" name="Crystal Oscillator" details="Quartz resonator." uses="Creates precise clock pulses for digital timing." position={[-0.5, 0, 0]} selectedId={selectedId} onSelect={setSelectedId}>
      <Oscillator />
    </InteractiveComponent>, 'osc');

  add(-0.5, 0.2, 
    <InteractiveComponent id="creson" label="Y2" name="Ceramic Resonator" details="3-pin timing element." uses="Offers a low-cost alternative for clock signals." position={[-0.5, 0, 0.2]} selectedId={selectedId} onSelect={setSelectedId}>
      <CeramicResonator />
    </InteractiveComponent>, 'creson');

  // 4. Peripherals & Logic
  add(-0.8, 0.5, 
    <InteractiveComponent id="opamp" label="U2" name="Operational Amplifier" details="Analog IC." uses="Magnifies small electrical signals for processing." position={[-0.8, 0, 0.5]} selectedId={selectedId} onSelect={setSelectedId}>
      <OpAmp />
    </InteractiveComponent>, 'opamp');

  add(-0.8, 0.2, 
    <InteractiveComponent id="diode" label="D1" name="Standard Diode" details="PN junction." uses="Restricts electrical current to a single direction." position={[-0.8, 0, 0.2]} selectedId={selectedId} onSelect={setSelectedId}>
      <Diode />
    </InteractiveComponent>, 'diode');

  add(0.4, 0.7, 
    <InteractiveComponent id="qfp3" label="U3" name="Auxiliary IC" details="QFP package logic chip." uses="Manages I/O operations and peripheral interfaces." position={[0.4, 0, 0.7]} selectedId={selectedId} onSelect={setSelectedId}>
      <QFPChip size={[0.25, 0.03, 0.25]} />
    </InteractiveComponent>, 'qfp3');

  // 5. Connectors & Interfaces
  add(-1.2, -0.85, 
    <InteractiveComponent id="conn" label="J1" name="Power & Data Ports" details="DC Jacks and USB Ports." position={[-1.2, 0, -0.85]} selectedId={selectedId} onSelect={setSelectedId}>
      <Connectors />
    </InteractiveComponent>, 'conn');

  add(1.3, -0.8, 
    <InteractiveComponent id="term" label="TB1" name="Terminal Block" details="Screw terminals." uses="Secures bare wires using small tightening screws." position={[1.3, 0, -0.8]} selectedId={selectedId} onSelect={setSelectedId}>
      <TerminalBlock pins={3} />
    </InteractiveComponent>, 'term');

  add(0, 0.9, 
    <InteractiveComponent id="ph4" label="JP1" name="Pin Header" details="Through-hole header." uses="Allows plug-and-play connections with jumper wires." position={[0, 0, 0.9]} selectedId={selectedId} onSelect={setSelectedId}>
      <PinHeader pins={12} />
    </InteractiveComponent>, 'ph4');

  // 6. UI & Indication
  add(-1.3, 0.6, 
    <InteractiveComponent id="led1" label="LED1" name="Status LED" details="Light Emitting Diode." uses="Emits light to indicate power or status." position={[-1.3, 0, 0.6]} selectedId={selectedId} onSelect={setSelectedId}>
      <LED color="#40ff40" />
    </InteractiveComponent>, 'led1');

  add(-1.3, 0.4, 
    <InteractiveComponent id="btn1" label="SW1" name="Push Button" details="Tactile switch." uses="Completes a circuit temporarily when pressed down." position={[-1.3, 0, 0.4]} selectedId={selectedId} onSelect={setSelectedId}>
      <PushButton />
    </InteractiveComponent>, 'btn1');

  add(1.3, 0.6, 
    <InteractiveComponent id="dip" label="SW2" name="DIP Switch" details="Dual In-line Package switches." uses="Configures hardware settings using tiny toggle switches." position={[1.3, 0, 0.6]} selectedId={selectedId} onSelect={setSelectedId}>
      <DIPSwitch />
    </InteractiveComponent>, 'dip');

  add(1.3, 0.2, 
    <InteractiveComponent id="buzz" label="BZ1" name="Piezo Buzzer" details="Audio component." uses="Generates audio alerts or simple beep tones." position={[1.3, 0, 0.2]} selectedId={selectedId} onSelect={setSelectedId}>
      <Buzzer />
    </InteractiveComponent>, 'buzz');

  add(0.8, -0.1, 
    <InteractiveComponent id="pot" label="RV1" name="Potentiometer" details="Variable resistor." uses="Adjusts resistance manually using a rotating knob." position={[0.8, 0, -0.1]} selectedId={selectedId} onSelect={setSelectedId}>
      <Potentiometer />
    </InteractiveComponent>, 'pot');

  // 7. Circuit Protection
  add(-1.3, -0.4, 
    <InteractiveComponent id="fuse" label="F1" name="Glass Fuse" details="Overcurrent protection." uses="Melts to break circuits during overcurrent events." position={[-1.3, 0, -0.4]} selectedId={selectedId} onSelect={setSelectedId}>
      <Fuse rot={Math.PI/2} />
    </InteractiveComponent>, 'fuse');

  add(-1.0, -0.4, 
    <InteractiveComponent id="varistor" label="RV2" name="Varistor" details="Voltage-dependent resistor." uses="Absorbs high voltage surges to protect parts." position={[-1.0, 0, -0.4]} selectedId={selectedId} onSelect={setSelectedId}>
      <Varistor />
    </InteractiveComponent>, 'varistor');

  add(-0.8, -0.4, 
    <InteractiveComponent id="tvs" label="D2" name="TVS Diode" details="Transient Voltage Suppressor." uses="Shields sensitive chips from static electricity discharges." position={[-0.8, 0, -0.4]} selectedId={selectedId} onSelect={setSelectedId}>
      <TVSDiode />
    </InteractiveComponent>, 'tvs');

  // 8. General Passives (Resistors & Transistors & SMT Caps)
  add(0.5, 0.3, 
    <InteractiveComponent id="mos" label="Q1" name="Transistor" details="Power MOSFET or BJT." uses="Switches power or amplifies current in a circuit." position={[0.5, 0, 0.3]} selectedId={selectedId} onSelect={setSelectedId}>
      <Transistor />
    </InteractiveComponent>, 'mos');

  // Add some passives around the CPU
  const passives = useMemo(() => {
    const p: { x: number; z: number; rot: number }[] = [];
    let seed = 54321;
    const random = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for(let i=0; i<30; i++) {
      const px = (random() - 0.5) * 2.8;
      const pz = (random() - 0.5) * 1.8;
      if (Math.abs(px) < 0.6 && Math.abs(pz) < 0.6) continue;
      p.push({ x: px, z: pz, rot: random() > 0.5 ? 0 : Math.PI/2 });
    }
    return p;
  }, []);
  
  passives.forEach((p, i) => {
    if (i % 2 === 0) {
      add(p.x, p.z, 
        <InteractiveComponent id={`r-${i}`} label={`R${i+2}`} name={`SMD Resistor`} details="Current limiting." uses="Limits current flow to protect other components." position={[p.x, 0, p.z]} selectedId={selectedId} onSelect={setSelectedId}>
          <SMDResistor rot={p.rot} />
        </InteractiveComponent>, `r-${i}`);
    } else {
      add(p.x, p.z, 
        <InteractiveComponent id={`c-${i}`} label={`C${i+2}`} name={`SMD Capacitor`} details="Energy storage." uses="Stores voltage temporarily to smooth power spikes." position={[p.x, 0, p.z]} selectedId={selectedId} onSelect={setSelectedId}>
          <SMDCapacitor rot={p.rot} />
        </InteractiveComponent>, `c-${i}`);
    }
  });

  return (
    <>
      <OrbitControls enableZoom={true} enablePan={true} autoRotate={false} minPolarAngle={0} maxPolarAngle={Math.PI / 1.8} dampingFactor={0.05} enableDamping />
      
      {/* Darker CAD Environment & Lighting (No Harsh White Light) */}
      <Environment files="https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/potsdamer_platz_1k.hdr" environmentIntensity={0.6} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 15, 10]} intensity={0.5} color="#e8f0ff" castShadow />

      <group ref={groupRef} scale={scale} rotation={[-0.2, 0, 0]}>
        {/* ── Solid Central Board ── */}
        <group onPointerMissed={() => setSelectedId(null)}>
          <mesh position={[0, 0, 0]}><boxGeometry args={[boardSize.x, boardSize.y, boardSize.z]} />{matSolderMask}</mesh>
          <mesh position={[0, 0.025, 0]}><boxGeometry args={[boardSize.x, 0.001, boardSize.z]} />{matSolderMask}</mesh>
          <mesh position={[0, -0.025, 0]}><boxGeometry args={[boardSize.x, 0.001, boardSize.z]} />{matSolderMask}</mesh>
        </group>

        {/* ── PCB Traces (Wiring Lines) ── */}
        <TraceLine start={[-1.2, -0.85]} end={[-0.5, -0.85]} />
        <TraceLine start={[-0.5, -0.85]} end={[smpsX, smpsZ]} />
        <TraceLine start={[smpsX, smpsZ]} end={[0.2, -0.2]} />
        <TraceLine start={[0.2, -0.2]} end={[0, 0]} />
        <TraceLine start={[0, 0]} end={[-0.5, 0]} />
        <TraceLine start={[0, 0]} end={[0, 0.9]} />
        <TraceLine start={[0, 0]} end={[0.4, 0.7]} />
        <TraceLine start={[0, 0]} end={[-0.5, 0.5]} />
        <TraceLine start={[-0.5, 0.5]} end={[-0.8, 0.5]} />

        {/* ── Vias ── */}
        <BoardVias />

        {/* ── Static Component Groups ── */}
        <QuadrantGroup>{quadrants.TL}</QuadrantGroup>
        <QuadrantGroup>{quadrants.TR}</QuadrantGroup>
        <QuadrantGroup>{quadrants.BL}</QuadrantGroup>
        <QuadrantGroup>{quadrants.BR}</QuadrantGroup>
      </group>
    </>
  );
}