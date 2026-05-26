import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";

const SocialLinks = () => {
  return (
    <div
      className="
        fixed
        bottom-8
        right-8
        z-50
      "
    >

      <div
        className="
          flex
          items-center
          gap-6
          px-6
          py-4
          rounded-3xl
          backdrop-blur-md
          bg-white/5
          border
          border-cyan-400/30
          shadow-[0_0_30px_rgba(0,255,255,0.25)]
        "
      >

        {/* GitHub */}

        <a
          href="https://github.com/SARTHAKSSS-MAKER"
          target="_blank"
          rel="noopener noreferrer"
          className="
            text-white
            text-4xl
            hover:text-cyan-400
            hover:scale-125
            transition
            duration-300
            hover:drop-shadow-[0_0_20px_rgba(0,255,255,0.9)]
          "
        >
          <FaGithub />
        </a>

        {/* LinkedIn */}

        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="
            text-blue-400
            text-4xl
            hover:scale-125
            transition
            duration-300
            hover:drop-shadow-[0_0_20px_rgba(0,150,255,0.9)]
          "
        >
          <FaLinkedin />
        </a>

        {/* Instagram */}

        <a
          href="https://instagram.com/__________Sarthak___________"
          target="_blank"
          rel="noopener noreferrer"
          className="
            text-pink-400
            text-4xl
            hover:scale-125
            transition
            duration-300
            hover:drop-shadow-[0_0_20px_rgba(255,0,150,0.9)]
          "
        >
          <FaInstagram />
        </a>

        {/* Email */}

        <a
          href="mailto:sarthakpoojary2005@gmail.com"
          className="
            text-red-400
            text-4xl
            hover:scale-125
            transition
            duration-300
            hover:drop-shadow-[0_0_20px_rgba(255,80,80,0.9)]
          "
        >
          <MdEmail />
        </a>

      </div>

    </div>
  );
};

export default SocialLinks;