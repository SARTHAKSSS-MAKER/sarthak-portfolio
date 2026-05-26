import { TypeAnimation } from "react-type-animation";

const HeroContent = () => {
  return (
    <div className="absolute bottom-32 w-full flex justify-center z-10 pointer-events-none">

      <div className="text-2xl text-white font-semibold">
        <TypeAnimation
          sequence={[
            "AI Developer",
            2000,
            "Ethical Hacker",
            2000,
            "Full Stack Developer",
            2000,
            "DSA Enthusiast",
            2000,
          ]}
          speed={50}
          repeat={Infinity}
        />
      </div>

    </div>
  );
};

export default HeroContent;