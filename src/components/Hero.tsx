import { Float, Center, Text3D } from "@react-three/drei";

const Hero = () => {
  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={1}
    >
      <Center>
        <Text3D
          font="https://threejs.org/examples/fonts/helvetiker_regular.typeface.json"
          size={1.4}
          height={0.35}
          bevelEnabled
          bevelThickness={0.02}
          bevelSize={0.02}
          bevelSegments={5}
        >
          SARTHAK

          <meshStandardMaterial
            color="#ffffff"
            emissive="#00ffff"
            emissiveIntensity={2.5}
            metalness={0.6}
            roughness={0.1}
          />
        </Text3D>
      </Center>
    </Float>
  );
};

export default Hero;