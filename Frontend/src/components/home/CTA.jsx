import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="relative overflow-hidden py-36">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-700" />

      {/* Glow */}

      <div className="absolute -top-40 left-20 w-96 h-96 rounded-full bg-cyan-400/20 blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-violet-500/20 blur-[140px]" />

      {/* Floating circles */}

      <motion.div
        animate={{
          y: [-10, 15, -10],
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
        }}
        className="
          absolute
          top-20
          right-32
          w-28
          h-28
          rounded-full
          border
          border-white/20
        "
      />

      <motion.div
        animate={{
          y: [15, -10, 15],
        }}
        transition={{
          repeat: Infinity,
          duration: 7,
        }}
        className="
          absolute
          bottom-16
          left-24
          w-20
          h-20
          rounded-full
          border
          border-white/20
        "
      />

      <div className="relative max-w-6xl mx-auto px-8 text-center">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-white backdrop-blur">

            <Sparkles size={18} />

            Enterprise AI Platform

          </div>

          <h2 className="mt-8 text-6xl font-black text-white leading-tight">

            Ready to Build Your
            <br />
            Enterprise AI Assistant?

          </h2>

          <p className="mt-8 max-w-3xl mx-auto text-xl leading-9 text-blue-100">

            Upload your company policies once.
            Let employees ask natural language questions
            and receive accurate, policy-based answers instantly.

          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-6">

            <Link
              to="/signup"
              className="
                group
                flex
                items-center
                gap-3
                rounded-2xl
                bg-white
                px-8
                py-4
                font-semibold
                text-zinc-900
                shadow-xl
                transition
                hover:scale-105
              "
            >

              Get Started

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />

            </Link>

            <button
              className="
                rounded-2xl
                border
                border-white/30
                bg-white/10
                backdrop-blur
                px-8
                py-4
                font-semibold
                text-white
                transition
                hover:bg-white/20
              "
            >

              Book Demo

            </button>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default CTA;