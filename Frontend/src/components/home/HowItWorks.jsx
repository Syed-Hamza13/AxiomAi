import { motion } from "framer-motion";
import {
  Upload,
  FileText,
  Scissors,
  BrainCircuit,
  Database,
  Search,
  MessageSquareText,
} from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Policies",
    description:
      "Upload company policies and SOP documents securely into your workspace.",
  },
  {
    icon: FileText,
    title: "Extract Text",
    description:
      "AxiomAI automatically extracts readable text from uploaded documents.",
  },
  {
    icon: Scissors,
    title: "Chunk Documents",
    description:
      "Large policies are intelligently divided into semantic chunks for better retrieval.",
  },
  {
    icon: BrainCircuit,
    title: "Generate Embeddings",
    description:
      "Ollama creates local embeddings so your documents never leave your infrastructure.",
  },
  {
    icon: Database,
    title: "Store in ChromaDB",
    description:
      "Chunks and embeddings are indexed for extremely fast semantic search.",
  },
  {
    icon: Search,
    title: "Retrieve Context",
    description:
      "When an employee asks a question, only the most relevant policy chunks are retrieved.",
  },
  {
    icon: MessageSquareText,
    title: "AI Answer",
    description:
      "The LLM answers only from retrieved company policies with accurate contextual responses.",
  },
];

function HowItWorks() {
  return (
    <section
      id="workflow"
      className="py-32 bg-white"
    >
      <div className="max-w-6xl mx-auto px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center"
        >
          <p className="uppercase tracking-widest text-blue-600 font-semibold">
            Workflow
          </p>

          <h2 className="mt-4 text-5xl font-black text-zinc-900">
            How AxiomAI Works
          </h2>

          <p className="mt-6 text-lg text-zinc-600 max-w-3xl mx-auto leading-8">
            Every uploaded document passes through a complete Retrieval-Augmented
            Generation pipeline before employees can ask questions.
          </p>
        </motion.div>

        <div className="mt-24 relative">

          <div className="absolute left-7 top-0 bottom-0 w-[2px] bg-zinc-200" />

          <div className="space-y-12">

            {steps.map((step, index) => {

              const Icon = step.icon;

              return (

                <motion.div
                  key={step.title}
                  initial={{
                    opacity: 0,
                    x: -30,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * .08,
                  }}
                  className="flex gap-8 relative"
                >

                  <div
                    className="
                      w-14
                      h-14
                      rounded-full
                      bg-blue-600
                      flex
                      items-center
                      justify-center
                      shrink-0
                      z-10
                    "
                  >
                    <Icon
                      size={24}
                      color="white"
                    />
                  </div>

                  <div
                    className="
                      flex-1
                      rounded-3xl
                      border
                      border-zinc-200
                      p-8
                      bg-white
                      shadow-sm
                      hover:shadow-lg
                      transition
                    "
                  >
                    <h3 className="text-2xl font-bold text-zinc-900">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-zinc-600 leading-8">
                      {step.description}
                    </p>
                  </div>

                </motion.div>

              );

            })}

          </div>

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;