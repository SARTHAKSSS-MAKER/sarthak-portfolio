const Navbar = () => {
  return (

    <nav
      className="
        fixed
        top-6
        left-6
        z-50
      "
    >

      <div
        className="
          flex
          items-center
          gap-5
          px-5
          py-3
          rounded-2xl
          border
          border-cyan-400/20
          bg-black/40
          backdrop-blur-xl
          shadow-[0_0_25px_rgba(0,255,255,0.12)]
        "
      >

        <a
          href="#home"

          className="
            text-sm
            text-white
            hover:text-cyan-300
            transition
          "
        >
          Home
        </a>

        <a
          href="#about"

          className="
            text-sm
            text-white
            hover:text-cyan-300
            transition
          "
        >
          About
        </a>

        <a
          href="#skills"

          className="
            text-sm
            text-white
            hover:text-cyan-300
            transition
          "
        >
          Skills
        </a>

        <a
          href="#projects"

          className="
            text-sm
            text-white
            hover:text-cyan-300
            transition
          "
        >
          Projects
        </a>

        <a
          href="#resume"

          className="
            text-sm
            text-white
            hover:text-cyan-300
            transition
          "
        >
          Resume
        </a>

        <a
          href="#contact"

          className="
            text-sm
            text-white
            hover:text-cyan-300
            transition
          "
        >
          Contact
        </a>

      </div>

    </nav>

  );
};

export default Navbar;