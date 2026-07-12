import { motion } from "framer-motion";
import {
  CircleX,
  CircleCheckBig,
  FileSearch,
  Bot,
  Clock3,
  ShieldCheck,
} from "lucide-react";

const oldWay = [
  "Search through multiple PDFs",
  "Ask HR or managers repeatedly",
  "Different versions of policies",
  "Slow response time",
  "Manual document lookup",
];

const newWay = [
  "Ask questions naturally",
  "Instant AI answers",
  "Company-specific responses",
  "Semantic policy search",
  "Private & Secure AI",
];

function WhyAxiomAI() {
  return (
    <section className="py-32 bg-zinc-100">

      <div className="max-w-7xl mx-auto px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <p className="uppercase tracking-widest text-blue-600 font-semibold">
            Why AxiomAI
          </p>

          <h2 className="mt-4 text-5xl font-black text-zinc-900">
            Stop Searching PDFs.
            <br />
            Start Asking Questions.
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-zinc-600 text-lg leading-8">
            Traditional policy management wastes employee time.
            AxiomAI transforms static documents into an intelligent
            enterprise knowledge assistant.
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 mt-20">

          {/* OLD */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="
              rounded-3xl
              border
              border-red-200
              bg-white
              p-8
              shadow-lg
            "
          >

            <div className="flex items-center gap-4">

              <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center">

                <FileSearch
                  className="text-red-600"
                  size={28}
                />

              </div>

              <div>

                <h3 className="text-3xl font-bold text-zinc-900">
                  Traditional Method
                </h3>

                <p className="text-zinc-500 mt-1">
                  Slow & Manual
                </p>

              </div>

            </div>

            <div className="mt-10 space-y-5">

              {oldWay.map((item) => (

                <div
                  key={item}
                  className="flex gap-4"
                >

                  <CircleX
                    className="text-red-500 mt-1 shrink-0"
                    size={22}
                  />

                  <span className="text-zinc-700 text-lg">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </motion.div>

          {/* AI */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="
              rounded-3xl
              bg-gradient-to-br
              from-blue-600
              to-indigo-700
              p-8
              shadow-2xl
              text-white
            "
          >

            <div className="flex items-center gap-4">

              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">

                <Bot
                  size={28}
                />

              </div>

              <div>

                <h3 className="text-3xl font-bold">
                  AxiomAI
                </h3>

                <p className="text-blue-100 mt-1">
                  Fast • Intelligent • Private
                </p>

              </div>

            </div>

            <div className="mt-10 space-y-5">

              {newWay.map((item) => (

                <div
                  key={item}
                  className="flex gap-4"
                >

                  <CircleCheckBig
                    className="text-green-300 mt-1 shrink-0"
                    size={22}
                  />

                  <span className="text-lg">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </motion.div>

        </div>

        {/* Bottom Metrics */}

        <div className="grid md:grid-cols-4 gap-6 mt-20">

          {[
            {
              icon: ShieldCheck,
              title: "Private AI",
              value: "100%",
            },
            {
              icon: Clock3,
              title: "Response Time",
              value: "< 3 sec",
            },
            {
              icon: Bot,
              title: "Local LLM",
              value: "Ollama",
            },
            {
              icon: FileSearch,
              title: "Search",
              value: "Semantic",
            },
          ].map((item) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                whileHover={{
                  scale: 1.05,
                  y: -6,
                }}
                className="
                  bg-white
                  rounded-2xl
                  p-8
                  text-center
                  shadow-lg
                "
              >

                <div className="w-14 h-14 rounded-2xl bg-blue-100 mx-auto flex items-center justify-center">

                  <Icon
                    className="text-blue-600"
                  />

                </div>

                <h3 className="mt-5 text-3xl font-black text-zinc-900">
                  {item.value}
                </h3>

                <p className="mt-2 text-zinc-600">
                  {item.title}
                </p>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
}

export default WhyAxiomAI;