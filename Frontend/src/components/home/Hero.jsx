import { motion } from "framer-motion";
import { ShieldCheck, BrainCircuit, Database } from "lucide-react";

import FloatingCards from "./FloatingCards";
import FloatingChat from "./FloatingChat";

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="
    absolute
    w-[650px]
    h-[650px]
    rounded-full
    blur-[140px]
    bg-blue-200/40
    -top-40
    right-0
  "
      />

      <div
        className="
    absolute
    w-[500px]
    h-[500px]
    rounded-full
    blur-[120px]
    bg-cyan-200/40
    bottom-0
    left-0
  "
      />
      <div className="max-w-7xl mx-auto px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="
                inline-flex
                items-center
                rounded-full
                bg-zinc-100
                px-4
                py-2
                text-sm
                text-zinc-700
                mb-8
              "
            >
              Enterprise AI Policy Intelligence Platform
            </div>

            <h1
              className="
                text-6xl
                font-black
                leading-tight
                tracking-tight
                text-zinc-900
              "
            >
              Understand Company Policies
              <span className="block text-blue-600">Instantly with AI</span>
            </h1>

            <p
              className="
                mt-8
                text-xl
                leading-9
                text-zinc-600
                max-w-xl
              "
            >
              Build a private AI assistant for your organization. Upload
              policies, Guidelines and Rules, then let employees ask questions in
              natural language using Retrieval-Augmented Generation.
            </p>

            <div className="flex gap-5 mt-10">
              <a
                href="/signup"
                className="
                  px-7
                  py-4
                  rounded-2xl
                  bg-black
                  text-white
                  font-medium
                  hover:bg-zinc-800
                  transition
                "
              >
                Start Free
              </a>

              <a
                href="#features"
                className="
                  px-7
                  py-4
                  rounded-2xl
                  border
                  border-zinc-300
                  hover:bg-zinc-100
                  transition
                "
              >
                Learn More
              </a>
            </div>

            <div className="flex gap-10 mt-14">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-blue-600" />

                <span className="text-zinc-700">Private AI</span>
              </div>

              <div className="flex items-center gap-3">
                <BrainCircuit className="text-blue-600" />

                <span className="text-zinc-700">Ollama</span>
              </div>

              <div className="flex items-center gap-3">
                <Database className="text-blue-600" />

                <span className="text-zinc-700">ChromaDB</span>
              </div>
            </div>
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative min-h-[700px]"
          >
            <div
              className="
                rounded-3xl
                border
                border-zinc-200
                bg-white
                shadow-2xl
                overflow-hidden
              "
            >
              <div className="border-b px-6 py-4">
                <p className="font-semibold text-zinc-900">
                  Enterprise Policy Assistant
                </p>

                <p className="text-sm text-zinc-500">
                  AI Powered Enterprise Chatbot
                </p>
              </div>

              <div className="p-6 space-y-5">
                <div className="flex justify-end">
                  <div className="bg-blue-600 text-white rounded-2xl px-4 py-3 max-w-sm">
                    Can I apply for staff loan twice?
                  </div>
                </div>

                <div className="flex">
                  <div className="bg-zinc-100 rounded-2xl px-4 py-3 max-w-md">
                    According to the Staff Loan Policy, a staff member can apply
                    for a loan only twice in a year.
                  </div>
                </div>
              </div>
            </div>
            <FloatingCards />

            <FloatingChat />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
