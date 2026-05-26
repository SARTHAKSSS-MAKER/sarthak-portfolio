import { Canvas, useFrame } from "@react-three/fiber";

import { Html } from "@react-three/drei";

import { useRef, useState } from "react";

import * as THREE from "three";

import {
  FaReact,
  FaPython,
  FaJava,
} from "react-icons/fa";

import {
  SiMongodb,
} from "react-icons/si";

import {
  GiMeal,
} from "react-icons/gi";

const projects = [

  {
    title: "Food App",

    tech: "Flask • MySQL",

    icon: (
      <GiMeal className="text-orange-400 text-5xl" />
    ),

    details:
      "Full stack food ordering website with login/signup, shopping cart and admin dashboard.",
  },

  {
    title: "NutriTrack",

    tech: "MERN • ML",

    icon: (
      <SiMongodb className="text-green-400 text-5xl" />
    ),

    details:
      "Nutrition and lifestyle tracking platform using MERN stack and machine learning integration.",
  },

  {
    title: "AI Assistant",

    tech: "Python • AI",

    icon: (
      <FaPython className="text-yellow-400 text-5xl" />
    ),

    details:
      "Voice enabled AI assistant using speech recognition and automation.",
  },

  {
    title: "Flappy Bird",

    tech: "Java • OOP",

    icon: (
      <FaJava className="text-red-400 text-5xl" />
    ),

    details:
      "GUI based Flappy Bird clone developed using Java and OOP concepts.",
  },

  {
    title: "Portfolio",

    tech: "React • Three.js",

    icon: (
      <FaReact className="text-cyan-400 text-5xl" />
    ),

    details:
      "3D futuristic portfolio using React Three Fiber and cinematic animations.",
  },

];

function OrbitCards({
  setSelected,
  selected,
}: {
  setSelected: any;
  selected: any;
}) {

  const orbitRef =
    useRef<THREE.Group>(null!);

  useFrame(() => {

    if (
      orbitRef.current &&
      !selected
    ) {

      orbitRef.current.rotation.y += 0.002;

    }

  });

  return (

    <group
      ref={orbitRef}
      rotation={[0.4, 0.6, 0]}
      
    >

      {projects.map((project, index) => {

        const angle =
          (index / projects.length) *
          Math.PI * 2;

        const radius = 5;

        const x =
          Math.cos(angle) * radius;

        const y =
          Math.sin(angle * 2) * 1.2;

        const z =
          Math.sin(angle) * radius;

        return (

          <group
            key={index}

            position={[x, y, z]}

            rotation={[-0.4, 0.7, 0]}
          >

            <Html
              center
              transform
              occlude={false}
              style={{
                pointerEvents: "auto",
              }}
            >

              <div
                onClick={() =>
                  setSelected(project)
                }

                className="
                  w-56
                  rounded-3xl
                  border
                  border-cyan-400/20
                  bg-black/60
                  backdrop-blur-xl
                  px-5
                  py-5
                  text-center
                  shadow-[0_0_30px_rgba(0,255,255,0.15)]
                  hover:scale-110
                  hover:border-cyan-300
                  transition-all
                  duration-500
                  cursor-pointer
                  pointer-events-auto
                "
              >

                <div className="mb-4 flex justify-center">

                  {project.icon}

                </div>

                <h1
                  className="
                    text-cyan-300
                    font-bold
                    text-2xl
                    mb-2
                  "
                >
                  {project.title}
                </h1>

                <p
                  className="
                    text-gray-300
                    text-sm
                  "
                >
                  {project.tech}
                </p>

              </div>

            </Html>

          </group>

        );

      })}

    </group>
  );
}

const ProjectOrbit = () => {

  const [selected, setSelected] =
    useState<any>(null);

  return (

    <section
      id="projects"

      className="
        min-h-screen
        flex
        flex-col
        items-center
        justify-center
        relative
        text-white
      "
    >

      <h1
        className="
          text-6xl
          font-black
          text-cyan-400
          mb-4
        "
      >
        PROJECTS
      </h1>

      <div 
  className={`
    w-full
    h-[550px] -mt-32
    transition-all
    duration-500
    ${selected ? "blur-xl opacity-20 pointer-events-none" : ""}
  `}
>

        <Canvas
          camera={{
            position: [0, 0, 10],
          }}
        >

          <ambientLight intensity={2} />

          <directionalLight
            position={[3, 3, 5]}
          />

          <OrbitCards
            setSelected={setSelected}
            selected={selected}
          />

        </Canvas>

      </div>

      {/* PROJECT POPUP */}

      {selected && (

        <div
          className="
            fixed
            inset-0
            bg-black/95
            backdrop-blur-md
            flex
            items-center
            justify-center
            z-[9999]
          "
        >

          <div
            className="
              bg-[#111]
              border
              border-cyan-400/30
              rounded-3xl
              p-10
              w-[90%]
              max-w-xl
              backdrop-blur-xl
              shadow-[0_0_50px_rgba(0,255,255,0.25)]
            "
          >

            <div className="mb-6 flex justify-center">

              {selected.icon}

            </div>

            <h1
              className="
                text-4xl
                font-black
                text-cyan-300
                mb-6
                text-center
              "
            >
              {selected.title}
            </h1>

            <p
              className="
                text-cyan-200
                mb-6
                text-center
              "
            >
              {selected.tech}
            </p>

            <p
              className="
                text-gray-300
                leading-8
                text-center
              "
            >
              {selected.details}
            </p>

            <div className="flex justify-center">

              <button
                onClick={() =>
                  setSelected(null)
                }

                className="
                  mt-10
                  px-6
                  py-3
                  rounded-xl
                  bg-cyan-400/20
                  border
                  border-cyan-400/40
                  hover:bg-cyan-400/30
                  transition
                "
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </section>
  );
};

export default ProjectOrbit;