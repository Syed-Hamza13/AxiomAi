import { motion } from "framer-motion";
import {
  Upload,
  FileText,
  Database,
  BrainCircuit,
  Search,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "Policy Upload",
    description:
      "Upload DOCX company policies securely. Every workspace maintains its own isolated document repository.",
  },
  {
    icon: FileText,
    title: "Automatic Processing",
    description:
      "Policies are automatically cleaned, parsed, chunked and prepared for semantic search.",
  },
  {
    icon: BrainCircuit,
    title: "Private AI",
    description:
      "Uses Ollama locally so sensitive company documents never leave your infrastructure.",
  },
  {
    icon: Database,
    title: "Vector Database",
    description:
      "Policy chunks and embeddings are stored inside ChromaDB for lightning-fast retrieval.",
  },
  {
    icon: Search,
    title: "Semantic Search",
    description:
      "Employees ask questions in natural language while RAG retrieves only the relevant policy sections.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    description:
      "Multi-tenant architecture ensures every company's chatbot accesses only its own policies.",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="py-20 bg-zinc-50"
    >
      <div className="max-w-7xl mx-auto px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-blue-600 font-semibold tracking-wider uppercase">
            Features
          </p>

          <h2 className="mt-4 text-5xl font-black tracking-tight text-zinc-900">
            Everything Needed For Enterprise Policy Intelligence
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-600">
            From document upload to AI-powered answers, AxiomAI provides a
            complete private Retrieval-Augmented Generation pipeline for
            enterprises.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-20">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * .08,
                  duration: .5,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="
                  rounded-3xl
                  bg-white
                  border
                  border-zinc-200
                  p-8
                  shadow-sm
                  hover:shadow-xl
                  transition-all
                "
              >

                <div
                  className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-blue-100
                    flex
                    items-center
                    justify-center
                  "
                >
                  <Icon
                    className="text-blue-600"
                    size={26}
                  />
                </div>

                <h3 className="mt-7 text-2xl font-bold text-zinc-900">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-8 text-zinc-600">
                  {feature.description}
                </p>

              </motion.div>
            );

          })}

        </div>

      </div>
    </section>
  );
}

export default Features;