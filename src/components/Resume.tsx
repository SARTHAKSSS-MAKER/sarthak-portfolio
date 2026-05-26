const Resume = () => {

  return (

    <section
      id="resume"

      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-6
        relative
        text-white
      "
    >

      <div
        className="
          w-full
          max-w-4xl
          rounded-[40px]
          border
          border-cyan-400/20
          bg-white/5
          backdrop-blur-xl
          p-12
          shadow-[0_0_60px_rgba(0,255,255,0.15)]
          text-center
        "
      >

        <h1
          className="
            text-6xl
            font-black
            text-cyan-400
            mb-10
          "
        >
          RESUME
        </h1>

        <div
          className="
            flex
            justify-center
            mb-8
          "
        >

          <div
            className="
              w-28
              h-28
              rounded-full
              bg-cyan-400/10
              border
              border-cyan-400/30
              flex
              items-center
              justify-center
              text-5xl
              shadow-[0_0_30px_rgba(0,255,255,0.25)]
            "
          >
            📄
          </div>

        </div>

        <h2
          className="
            text-4xl
            font-bold
            mb-4
          "
        >
          Sarthak C Poojary
        </h2>

        <p
          className="
            text-cyan-200
            text-xl
            mb-8
          "
        >
          Full Stack Developer • AI/ML Enthusiast • Ethical Hacker
        </p>

        <p
          className="
            text-gray-300
            leading-8
            max-w-2xl
            mx-auto
            mb-12
          "
        >
          Passionate Data Engineering student focused on building futuristic
          web applications, AI-powered systems and immersive user experiences.
        </p>

        <div
          className="
            flex
            flex-wrap
            justify-center
            gap-6
          "
        >

          <a
            href="/resume.pdf"
            download

            className="
              px-8
              py-4
              rounded-2xl
              bg-cyan-400/20
              border
              border-cyan-400/30
              hover:bg-cyan-400/30
              hover:scale-105
              transition-all
              duration-300
              text-cyan-200
              font-semibold
              shadow-[0_0_25px_rgba(0,255,255,0.2)]
            "
          >
            Download Resume
          </a>

          <a
            href="/resume.pdf"
            target="_blank"

            className="
              px-8
              py-4
              rounded-2xl
              bg-white/10
              border
              border-white/10
              hover:bg-white/20
              hover:scale-105
              transition-all
              duration-300
              text-white
              font-semibold
            "
          >
            Preview Resume
          </a>

        </div>

      </div>

    </section>
  );
};

export default Resume;