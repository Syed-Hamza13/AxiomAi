import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Does AxiomAI send our documents to OpenAI or any cloud AI?",
    answer:
      "No. AxiomAI is designed to work with local Ollama models. Your company policies remain inside your own infrastructure and never leave your server.",
  },
  {
    question: "Which document formats are supported?",
    answer:
      "Currently DOCX documents are supported. PDF support is planned in the next release.",
  },
  {
    question: "Can multiple companies use the same AxiomAI instance?",
    answer:
      "Yes. AxiomAI uses a multi-tenant architecture. Every company has its own workspace, chatbot URL, uploaded documents and isolated vector data.",
  },
  {
    question: "How are answers generated?",
    answer:
      "Employee questions are converted into embeddings, relevant policy chunks are retrieved from ChromaDB using semantic search, and the LLM generates an answer using only those retrieved policy sections.",
  },
  {
    question: "Is internet required for answering employee questions?",
    answer:
      "No. If Ollama and ChromaDB are running locally, employees can query company policies without relying on external AI services.",
  },
  {
    question: "Can employees access another company's policies?",
    answer:
      "No. Every chatbot is linked to its own workspace and retrieval is restricted to that company's documents only.",
  },
];

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-32 bg-zinc-50">

      <div className="max-w-5xl mx-auto px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <p className="uppercase tracking-widest text-blue-600 font-semibold">
            FAQ
          </p>

          <h2 className="mt-4 text-5xl font-black text-zinc-900">
            Frequently Asked Questions
          </h2>

          <p className="mt-6 text-lg text-zinc-600 leading-8">
            Everything you need to know about AxiomAI.
          </p>

        </motion.div>

        <div className="mt-16 space-y-5">

          {faqs.map((faq, index) => (

            <motion.div
              key={faq.question}
              layout
              className="
                bg-white
                border
                border-zinc-200
                rounded-3xl
                overflow-hidden
              "
            >

              <button
                onClick={() =>
                  setOpen(open === index ? -1 : index)
                }
                className="
                  w-full
                  px-8
                  py-6
                  flex
                  justify-between
                  items-center
                  text-left
                "
              >

                <span className="text-xl font-semibold text-zinc-900">
                  {faq.question}
                </span>

                <motion.div
                  animate={{
                    rotate: open === index ? 180 : 0,
                  }}
                >

                  <ChevronDown />

                </motion.div>

              </button>

              <AnimatePresence>

                {open === index && (

                  <motion.div
                    initial={{
                      opacity: 0,
                      height: 0,
                    }}
                    animate={{
                      opacity: 1,
                      height: "auto",
                    }}
                    exit={{
                      opacity: 0,
                      height: 0,
                    }}
                  >

                    <div className="px-8 pb-7 text-zinc-600 leading-8">

                      {faq.answer}

                    </div>

                  </motion.div>

                )}

              </AnimatePresence>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FAQ;