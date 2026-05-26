import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

import {
  MdEmail,
  MdPhone,
} from "react-icons/md";

const Contact = () => {
  return (

    <section
      id="contact"
      className="
        min-h-screen
        flex
        flex-col
        items-center
        justify-center
        text-white
        px-6
        relative
      "
    >

      {/* HEADING */}

      <h1
        className="
          text-6xl
          font-black
          text-cyan-400
          mb-20
        "
      >
        CONTACT
      </h1>

      {/* CONTACT CARDS */}

      <div
        className="
          grid
          md:grid-cols-2
          gap-8
          w-full
          max-w-5xl
        "
      >

        {/* EMAIL */}

        <a
          href="mailto:sarthakpoojary2005@gmail.com"
          className="
            flex
            items-center
            gap-4
            px-6
            py-5
            rounded-3xl
            bg-white/5
            border
            border-cyan-400/20
            backdrop-blur-xl
            hover:border-cyan-300
            hover:scale-105
            transition-all
            duration-300
          "
        >

          <MdEmail className="text-5xl text-cyan-300" />

          <div>

            <h1
              className="
                text-2xl
                font-bold
              "
            >
              Email
            </h1>

            <p className="text-gray-400">
              sarthakpoojary2005@gmail.com
            </p>

          </div>

        </a>

        {/* PHONE */}

        <a
          href="tel:+918766073743"
          className="
            flex
            items-center
            gap-4
            px-6
            py-5
            rounded-3xl
            bg-white/5
            border
            border-cyan-400/20
            backdrop-blur-xl
            hover:border-cyan-300
            hover:scale-105
            transition-all
            duration-300
          "
        >

          <MdPhone className="text-5xl text-green-400" />

          <div>

            <h1
              className="
                text-2xl
                font-bold
              "
            >
              Phone
            </h1>

            <p className="text-gray-400">
              +91 8766073743
            </p>

          </div>

        </a>

        {/* GITHUB */}

        <a
          href="https://github.com/SARTHAKSSS-MAKER"
          target="_blank"
          rel="noreferrer"
          className="
            flex
            items-center
            gap-4
            px-6
            py-5
            rounded-3xl
            bg-white/5
            border
            border-cyan-400/20
            backdrop-blur-xl
            hover:border-cyan-300
            hover:scale-105
            transition-all
            duration-300
          "
        >

          <FaGithub className="text-5xl text-white" />

          <div>

            <h1
              className="
                text-2xl
                font-bold
              "
            >
              GitHub
            </h1>

            <p className="text-gray-400">
              github.com/SARTHAKSSS-MAKER
            </p>

          </div>

        </a>

        {/* LINKEDIN */}

        <a
          href="https://linkedin.com/in/YOUR-LINKEDIN"
          target="_blank"
          rel="noreferrer"
          className="
            flex
            items-center
            gap-4
            px-6
            py-5
            rounded-3xl
            bg-white/5
            border
            border-cyan-400/20
            backdrop-blur-xl
            hover:border-cyan-300
            hover:scale-105
            transition-all
            duration-300
          "
        >

          <FaLinkedin className="text-5xl text-blue-400" />

          <div>

            <h1
              className="
                text-2xl
                font-bold
              "
            >
              LinkedIn
            </h1>

            <p className="text-gray-400">
              Connect professionally
            </p>

          </div>

        </a>

        {/* INSTAGRAM */}

        <a
          href="https://instagram.com/YOUR-INSTAGRAM"
          target="_blank"
          rel="noreferrer"
          className="
            flex
            items-center
            gap-4
            px-6
            py-5
            rounded-3xl
            bg-white/5
            border
            border-pink-400/20
            backdrop-blur-xl
            hover:border-pink-300
            hover:scale-105
            transition-all
            duration-300
          "
        >

          <FaInstagram className="text-5xl text-pink-400" />

          <div>

            <h1
              className="
                text-2xl
                font-bold
              "
            >
              Instagram
            </h1>

            <p className="text-gray-400">
              Follow on Instagram
            </p>

          </div>

        </a>

      </div>

    </section>
  );
};

export default Contact;