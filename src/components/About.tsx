const About = () => {
  return (

    <section
      id="about"
      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-10
        py-32
        text-white
      "
    >

      <div
        className="
          max-w-6xl
          grid
          md:grid-cols-2
          gap-20
          items-center
        "
      >

        {/* LEFT SIDE */}

        <div>

          <h1
            className="
              text-6xl
              font-black
              text-cyan-400
              mb-10
            "
          >
            ABOUT ME
          </h1>

          <p
            className="
              text-gray-300
              text-xl
              leading-10
            "
          >
            I am <span className="text-cyan-400 font-bold">Sarthak</span>,
            a passionate developer focused on
            AI, Full Stack Development,
            Ethical Hacking and futuristic web experiences.

            <br /><br />

            I love building cinematic,
            interactive and visually powerful applications
            using modern technologies like React,
            TypeScript, Flask and MongoDB.

            <br /><br />

            Currently exploring advanced
            web animations, AI systems,
            cybersecurity and scalable applications.
          </p>

        </div>

        {/* RIGHT SIDE */}

        <div
          className="
            relative
            flex
            justify-center
            items-center
          "
        >

          <div
            className="
              w-[350px]
              h-[350px]
              rounded-full
              bg-cyan-400/10
              border
              border-cyan-400/30
              backdrop-blur-xl
              shadow-[0_0_60px_rgba(0,255,255,0.3)]
              flex
              items-center
              justify-center
              text-8xl
            "
          >
            😈
          </div>

        </div>

      </div>

    </section>
  );
};

export default About;