import { Link } from "react-router-dom";
import {
  ShieldCheck,
  GitBranch,
  Mail,
  ArrowUpRight,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800">

      <div className="max-w-7xl mx-auto px-8 py-20">

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-14">

          {/* Brand */}

          <div>

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center">

                <ShieldCheck className="text-white" size={22} />

              </div>

              <div>

                <h2 className="text-white text-2xl font-bold">
                  AxiomAI
                </h2>

                <p className="text-zinc-500 text-sm">
                  Enterprise Policy Intelligence
                </p>

              </div>

            </div>

            <p className="mt-6 text-zinc-400 leading-8">

              Build secure enterprise AI assistants that answer employee
              questions using your own company policies.

            </p>

          </div>

          {/* Product */}

          <div>

            <h3 className="text-white font-semibold text-lg">
              Product
            </h3>

            <div className="mt-6 flex flex-col gap-4">

              <a href="#features" className="text-zinc-400 hover:text-white transition">
                Features
              </a>

              <a href="#architecture" className="text-zinc-400 hover:text-white transition">
                Architecture
              </a>

              <a href="#faq" className="text-zinc-400 hover:text-white transition">
                FAQ
              </a>

              <Link
                to="/signup"
                className="text-zinc-400 hover:text-white transition"
              >
                Get Started
              </Link>

            </div>

          </div>

          {/* Technology */}

          <div>

            <h3 className="text-white font-semibold text-lg">
              Technology
            </h3>

            <div className="mt-6 flex flex-col gap-4 text-zinc-400">

              <span>React + Tailwind CSS</span>

              <span>Node.js + Express</span>

              <span>MongoDB Atlas</span>

              <span>Ollama + ChromaDB</span>

              <span>RAG Pipeline</span>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-white font-semibold text-lg">
              Contact
            </h3>

            <div className="mt-6 space-y-4">

              <div className="flex items-center gap-3 text-zinc-400">

                <Mail size={18} />

                support@axiomai.local

              </div>

              <a
                href="#"
                className="
                  inline-flex
                  items-center
                  gap-2
                  text-zinc-400
                  hover:text-white
                  transition
                "
              >

                <GitBranch size={18} />

                GitHub

                <ArrowUpRight size={15} />

              </a>

            </div>

          </div>

        </div>

        <div className="mt-16 border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-zinc-500 text-sm">

            © {new Date().getFullYear()} AxiomAI.
            All Rights Reserved.

          </p>

          <p className="text-zinc-500 text-sm">

            Built with React • Node.js • Ollama • ChromaDB • MongoDB Atlas

          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;