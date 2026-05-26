import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

import { FaReact, FaPython } from "react-icons/fa";

import {
  SiMongodb,
  SiFlask,
  SiTypescript,
} from "react-icons/si";

const icons = [
  <FaReact color="#61DBFB" size={35} />,
  <FaPython color="#FFD43B" size={35} />,
  <SiMongodb color="#00ed64" size={35} />,
  <SiFlask color="white" size={35} />,
  <SiTypescript color="#3178c6" size={35} />,
];

const OrbitIcon = ({
  icon,
  radius,
  speed,
  offset,
}: any) => {
  const ref = useRef<THREE.Group>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + offset;

    ref.current.position.x = Math.cos(t) * radius;

ref.current.position.y =
  Math.sin(t) * radius * 0.5-0.8;

ref.current.position.z =
  Math.sin(t) * radius;
  });

  return (
    <group ref={ref}>
      <Html center>
        <div className="animate-pulse">
          {icon}
        </div>
      </Html>
    </group>
  );
};

export default function TechOrbit() {
  return (
    <>
      <OrbitIcon
        icon={icons[0]}
        radius={4.5}
        speed={0.6}
        offset={0}
      />

      <OrbitIcon
        icon={icons[1]}
        radius={4.5}
        speed={0.6}
        offset={1.2}
      />

      <OrbitIcon
        icon={icons[2]}
        radius={4.5}
        speed={0.6}
        offset={2.4}
      />

      <OrbitIcon
        icon={icons[3]}
        radius={4.5}
        speed={0.6}
        offset={3.6}
      />

      <OrbitIcon
        icon={icons[4]}
        radius={4.5}
        speed={0.6}
        offset={4.8}
      />
    </>
  );
}