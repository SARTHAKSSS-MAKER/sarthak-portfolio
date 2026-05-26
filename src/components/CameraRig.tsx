import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

const CameraRig = () => {
  const { camera, mouse } = useThree();

  const vec = useRef(new THREE.Vector3());

  useFrame(() => {
    camera.position.lerp(
      vec.current.set(mouse.x * 1.5, mouse.y * 1.5, 8),
      0.05
    );

    camera.lookAt(0, 0, 0);
  });

  return null;
};

export default CameraRig;