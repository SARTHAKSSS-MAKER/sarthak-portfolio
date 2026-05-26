import { Stars } from "@react-three/drei";

const Background = () => {
  return (
    <>
      <color attach="background" args={["black"]} />
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
    </>
  );
};

export default Background;