import React, { useEffect, useRef, useState } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { OrbitControls } from "@react-three/drei";

// 2K textures: plenty for a ~450px canvas and ~25x lighter than the 8K originals.
import EarthCloudsMap from "../../assets/textures/earth_clouds_2k.jpg";
import EarthDayMap from "../../assets/textures/earth_daymap_2k.jpg";
import EarthNormalMap from "../../assets/textures/earth_normal_2k.jpg";

const TARGET_POSITION = new THREE.Vector3(0, 0, 3);
const ZOOM_TARGET_SCALE = 2.2;

// Lalitpur, and the turn that brings it to face the camera
const LAT = THREE.MathUtils.degToRad(27.67);
const LON = THREE.MathUtils.degToRad(85.32);
const FACING = -(LON + Math.PI / 2);
const TILT = 0.3;
const PIN = new THREE.Vector3(
  Math.cos(LAT) * Math.cos(LON),
  Math.sin(LAT),
  -Math.cos(LAT) * Math.sin(LON),
).multiplyScalar(1.21);

const LandEarth = ({ zooming, onZoom, onArrive, onReady }) => {
  const [colorMap, normalMap, cloudsMap] = useLoader(THREE.TextureLoader, [
    EarthDayMap,
    EarthNormalMap,
    EarthCloudsMap,
  ]);

  const earthRef = useRef(null);
  const cloudsRef = useRef(null);

  // Animation state lives in refs so useFrame never triggers a React re-render.
  const scale = useRef(0.1);
  const arrived = useRef(false);
  const time = useRef(0);
  const [still] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    onReady?.();
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [onReady]);

  useFrame((_, delta) => {
    const earth = earthRef.current;
    const clouds = cloudsRef.current;
    if (!earth || !clouds) return;

    // Normalise to ~1 per frame at 60fps so speed is frame-rate independent.
    const step = Math.min(delta, 0.05) * 60;

    earth.position.lerp(TARGET_POSITION, 0.05 * step);
    clouds.position.copy(earth.position);

    if (zooming) {
      scale.current = Math.min(scale.current + 0.03 * step, ZOOM_TARGET_SCALE);
      if (scale.current >= ZOOM_TARGET_SCALE && !arrived.current) {
        arrived.current = true;
        onArrive();
      }
    } else {
      // Ease-out grow-in on first appearance
      scale.current += (1 - scale.current) * 0.06 * step;
      // Sways slowly, so Nepal never turns out of sight
      if (!still) time.current += delta;
      earth.rotation.y = FACING + Math.sin(time.current * 0.35) * 0.45;
    }

    earth.scale.setScalar(scale.current);
    clouds.scale.setScalar(scale.current);
    if (!still) clouds.rotation.y += 0.001 * step;
  });

  return (
    <>
      <ambientLight intensity={1.4} />
      <pointLight color="#f6f3ea" position={[2, 0, 5]} intensity={15.2} />

      {/* Clouds */}
      <mesh ref={cloudsRef} scale={0.1}>
        <sphereGeometry args={[1.2, 48, 48]} />
        <meshPhongMaterial
          map={cloudsMap}
          opacity={0.4}
          depthWrite={true}
          transparent={true}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Earth */}
      <mesh
        ref={earthRef}
        scale={0.1}
        rotation={[TILT, FACING, 0]}
        onClick={(e) => {
          e.stopPropagation();
          // Dragging the globe around is not a click
          if (e.delta < 6) onZoom();
        }}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "auto")}
      >
        <sphereGeometry args={[1.19, 48, 48]} />
        <meshStandardMaterial
          map={colorMap}
          normalMap={normalMap}
          metalness={0.4}
          roughness={0.7}
        />
        <mesh position={PIN}>
          <sphereGeometry args={[0.035, 20, 20]} />
          <meshBasicMaterial color="#ffb52e" />
        </mesh>
        <mesh position={PIN}>
          <sphereGeometry args={[0.075, 20, 20]} />
          <meshBasicMaterial color="#ffb52e" transparent opacity={0.3} depthWrite={false} />
        </mesh>
      </mesh>

      <OrbitControls
        enableRotate={true}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.5}
        target={[0, 0, 3]}
      />
    </>
  );
};

export default LandEarth;
