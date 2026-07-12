import { motion } from "framer-motion";
import {
  ShieldCheck,
  Database,
  BrainCircuit,
  Lock,
  Search,
  FileText,
} from "lucide-react";

const cards = [
  {
    icon: ShieldCheck,
    title: "Private AI",
    y: 0,
    x: -20,
  },
  {
    icon: BrainCircuit,
    title: "Ollama",
    y: 120,
    x: 260,
  },
  {
    icon: Database,
    title: "ChromaDB",
    y: 270,
    x: -30,
  },
  {
    icon: Search,
    title: "Semantic Search",
    y: 350,
    x: 250,
  },
  {
    icon: Lock,
    title: "Secure",
    y: 470,
    x: 40,
  },
  {
    icon: FileText,
    title: "RAG Pipeline",
    y: 560,
    x: 260,
  },
];

function FloatingCards() {
  return (
    <>
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={index}
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 3 + index,
              repeat: Infinity,
            }}
            className="absolute"
            style={{
              left: card.x,
              top: card.y,
            }}
          >
            <div
              className="
                bg-white/90
                backdrop-blur-xl
                border
                border-zinc-200
                shadow-xl
                rounded-2xl
                px-4
                py-3
                flex
                items-center
                gap-3
              "
            >
              <Icon size={18} className="text-blue-600" />

              <span className="font-medium text-sm">
                {card.title}
              </span>
            </div>
          </motion.div>
        );
      })}
    </>
  );
}

export default FloatingCards;