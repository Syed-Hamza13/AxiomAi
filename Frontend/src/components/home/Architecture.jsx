import { motion } from "framer-motion";
import {
  Laptop,
  Server,
  Database,
  BrainCircuit,
  HardDrive,
  MessageSquareText,
} from "lucide-react";

const blocks = [
  {
    title: "Employee",
    subtitle: "Browser / Chatbot",
    icon: Laptop,
  },
  {
    title: "React Frontend",
    subtitle: "Chat UI",
    icon: MessageSquareText,
  },
  {
    title: "Node.js Backend",
    subtitle: "Express API",
    icon: Server,
  },
  {
    title: "MongoDB Atlas",
    subtitle: "Workspace Metadata",
    icon: Database,
  },
  {
    title: "ChromaDB",
    subtitle: "Vectors & Chunks",
    icon: HardDrive,
  },
  {
    title: "Ollama",
    subtitle: "LLM + Embeddings",
    icon: BrainCircuit,
  },
];

function Architecture() {
  return (
    <section
      id="architecture"
      className="py-32 bg-zinc-950"
    >
      <div className="max-w-7xl mx-auto px-8">

        <motion.div
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
        >
          <p className="text-blue-400 uppercase tracking-widest font-semibold text-center">
            Architecture
          </p>

          <h2 className="text-center mt-4 text-5xl font-black text-white">
            Enterprise AI Architecture
          </h2>

          <p className="mt-6 text-center max-w-3xl mx-auto text-zinc-400 text-lg leading-8">
            Every employee question passes through a secure Retrieval-Augmented
            Generation pipeline before an answer is generated.
          </p>
        </motion.div>

        <div className="mt-24 flex flex-col items-center">

          {blocks.map((block,index)=>{

            const Icon=block.icon;

            return(

              <motion.div
                key={block.title}
                initial={{opacity:0,y:50}}
                whileInView={{opacity:1,y:0}}
                viewport={{once:true}}
                transition={{
                  delay:index*0.12
                }}
                className="flex flex-col items-center"
              >

                <div
                  className="
                  w-80
                  rounded-3xl
                  border
                  border-zinc-800
                  bg-zinc-900
                  p-8
                  shadow-xl
                "
                >

                  <div className="flex items-center gap-5">

                    <div
                      className="
                      w-14
                      h-14
                      rounded-2xl
                      bg-blue-600
                      flex
                      items-center
                      justify-center
                    "
                    >

                      <Icon
                        size={26}
                        color="white"
                      />

                    </div>

                    <div>

                      <h3 className="text-white text-xl font-bold">

                        {block.title}

                      </h3>

                      <p className="text-zinc-400 mt-1">

                        {block.subtitle}

                      </p>

                    </div>

                  </div>

                </div>

                {index!==blocks.length-1 && (

                  <motion.div
                    animate={{
                      y:[0,8,0]
                    }}
                    transition={{
                      repeat:Infinity,
                      duration:1.5
                    }}
                    className="
                      h-14
                      flex
                      items-center
                      justify-center
                    "
                  >

                    <div className="text-blue-500 text-3xl">

                      ↓

                    </div>

                  </motion.div>

                )}

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}

export default Architecture;