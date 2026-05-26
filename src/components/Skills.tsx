import { useState } from "react";

import {
  FaReact,
  FaPython,
} from "react-icons/fa";

import {
  SiTypescript,
  SiFlask,
  SiMongodb,
} from "react-icons/si";

const skills = [
  {
    name: "React",
    icon: <FaReact />,
    color: "text-cyan-400",
    desc: [
      "Built modern UI websites",
      "Used React Three Fiber",
      "Created reusable components",
      "Worked with animations",
    ],
  },

  {
    name: "Python",
    icon: <FaPython />,
    color: "text-yellow-400",
    desc: [
      "Built AI projects",
      "Worked on automation",
      "Created Flask backend",
      "Solved DSA problems",
    ],
  },

  {
    name: "TypeScript",
    icon: <SiTypescript />,
    color: "text-blue-400",
    desc: [
      "Used with React",
      "Type-safe frontend",
      "Better scalable apps",
      "Modern development",
    ],
  },

  {
    name: "Flask",
    icon: <SiFlask />,
    color: "text-white",
    desc: [
      "Built backend APIs",
      "Authentication systems",
      "Connected databases",
      "Portfolio backend",
    ],
  },

  {
    name: "MongoDB",
    icon: <SiMongodb />,
    color: "text-green-400",
    desc: [
      "Database management",
      "CRUD operations",
      "Backend integration",
      "NoSQL knowledge",
    ],
  },

  {
    name: "AI / ML",
    icon: "🤖",
    color: "text-pink-400",
    desc: [
      "Machine Learning basics",
      "Neural network concepts",
      "AI project learning",
      "Data Science interest",
    ],
  },

  {
    name: "Ethical Hacking",
    icon: "💀",
    color: "text-red-400",
    desc: [
      "Cybersecurity learning",
      "Networking concepts",
      "Security fundamentals",
      "Ethical hacking interest",
    ],
  },

  {
    name: "DSA",
    icon: "⚡",
    color: "text-cyan-300",
    desc: [
      "Solved coding problems",
      "Learned algorithms",
      "Practiced data structures",
      "Competitive programming",
    ],
  },
];

const Skills = () => {

  const [selectedSkill, setSelectedSkill] =
    useState<any>(null);

  return (
    <section
      id="skills"
      className="
        min-h-screen
        px-10
        py-32
        flex
        flex-col
        items-center
        justify-center
        text-white
      "
    >

      <h1
        className="
          text-6xl
          font-black
          mb-20
          text-cyan-400
        "
      >
        SKILLS
      </h1>

      <div
        className="
          grid
          grid-cols-2
          md:grid-cols-4
          gap-10
          max-w-6xl
        "
      >

        {skills.map((skill, index) => (

          <div
            key={index}

            onClick={() =>
              setSelectedSkill(skill)
            }

            className="
              cursor-pointer
              group
              relative
              p-8
              rounded-3xl
              bg-white/5
              backdrop-blur-lg
              border
              border-white/10
              hover:border-cyan-400
              transition-all
              duration-500
              hover:scale-110
              hover:shadow-[0_0_40px_rgba(0,255,255,0.3)]
            "
          >

            <div
              className={`
                text-6xl
                mb-6
                flex
                justify-center
                ${skill.color}
              `}
            >
              {skill.icon}
            </div>

            <h2
              className="
                text-center
                text-xl
                font-bold
              "
            >
              {skill.name}
            </h2>

          </div>

        ))}

      </div>

      {/* POPUP MODAL */}

      {selectedSkill && (

        <div
          className="
            fixed
            inset-0
            bg-black/70
            flex
            items-center
            justify-center
            z-50
          "
        >

          <div
            className="
              bg-[#111]
              border
              border-cyan-400/30
              p-10
              rounded-3xl
              w-[90%]
              max-w-xl
              backdrop-blur-xl
              shadow-[0_0_50px_rgba(0,255,255,0.2)]
            "
          >

            <div
              className={`
                text-7xl
                mb-6
                flex
                justify-center
                ${selectedSkill.color}
              `}
            >
              {selectedSkill.icon}
            </div>

            <h1
              className="
                text-4xl
                font-black
                text-center
                mb-8
              "
            >
              {selectedSkill.name}
            </h1>

            <ul className="space-y-4">

              {selectedSkill.desc.map(
                (item: string, index: number) => (

                  <li
                    key={index}
                    className="
                      text-lg
                      text-gray-300
                      border-l-2
                      border-cyan-400
                      pl-4
                    "
                  >
                    {item}
                  </li>

                )
              )}

            </ul>

            <button
              onClick={() =>
                setSelectedSkill(null)
              }

              className="
                mt-10
                w-full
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

      )}

    </section>
  );
};

export default Skills;