import FireCursor from "./components/FireCursor";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import CameraRig from "./components/CameraRig";
import Hero from "./components/Hero";
import Background from "./components/Background";
import HeroContent from "./components/HeroContent";
import Navbar from "./components/Navbar";
import SocialLinks from "./components/SocialLinks";
import { motion } from "framer-motion";
import TechOrbit from "./components/TechOrbit";
import Skills from "./components/Skills";
import About from "./components/About";
import ProjectOrbit from "./components/ProjectOrbit";
import Resume from "./components/Resume";
import Contact from "./components/Contact";

function App() {
  return (

    <motion.div
      id="home"

      initial={{ opacity: 0, scale: 1.1 }}

      animate={{ opacity: 1, scale: 1 }}

      transition={{ duration: 2 }}

      className="
        min-h-screen
        w-full
        relative
        bg-black
        overflow-x-hidden
      "
    >

      <FireCursor />

      <SocialLinks />

      <Navbar />

      {/* HERO SECTION */}

      <div className="h-screen relative">

        <HeroContent />

        <Canvas camera={{ position: [0, 0, 8] }}>

          <CameraRig />

          <ambientLight intensity={2} />

          <directionalLight position={[2, 2, 5]} />

          <Background />

          <Hero />

          <TechOrbit />
          

          <OrbitControls enableZoom={false} />

        </Canvas>

      </div>

      {/* SKILLS SECTION */}
      <About />
      <Skills />
      <ProjectOrbit />
      <Resume />
      <Contact />
      

    </motion.div>
  );
}

export default App;