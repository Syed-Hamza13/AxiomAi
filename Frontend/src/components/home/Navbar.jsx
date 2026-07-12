import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="
        sticky
        top-0
        z-50
        backdrop-blur-xl
        bg-white/70
        border-b
        border-zinc-200
      "
    >
      <div className="max-w-7xl mx-auto px-8 h-18 flex items-center justify-between">

        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-zinc-900"
        >
          AxiomAI
        </Link>

        <nav className="hidden lg:flex items-center gap-10 text-sm text-zinc-600">

          <a href="#features" className="hover:text-zinc-900 transition">
            Features
          </a>

          <a href="#workflow" className="hover:text-zinc-900 transition">
            Workflow
          </a>

          <a href="#architecture" className="hover:text-zinc-900 transition">
            Architecture
          </a>

          <a href="#pricing" className="hover:text-zinc-900 transition">
            Pricing
          </a>

        </nav>

        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="
              text-sm
              font-medium
              text-zinc-700
              hover:text-black
            "
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="
              rounded-xl
              bg-black
              text-white
              px-5
              py-2.5
              text-sm
              font-medium
              hover:bg-zinc-800
              transition
            "
          >
            Get Started
          </Link>

        </div>

      </div>
    </motion.header>
  );
}

export default Navbar;