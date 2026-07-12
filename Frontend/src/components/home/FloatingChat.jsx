import { motion } from "framer-motion";

function FloatingChat() {
  return (
    <motion.div
      animate={{
        y: [0, -10, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 5,
      }}
      className="
        absolute
        -right-16
        top-16
        w-72
      "
    >
      <div
        className="
          bg-white
          rounded-3xl
          shadow-2xl
          border
          border-zinc-200
          overflow-hidden
        "
      >
        <div className="px-5 py-4 border-b">

          <div className="text-sm font-semibold">
            Live AI Response
          </div>

        </div>

        <div className="p-5 space-y-4">

          <div className="flex justify-end">

            <div className="bg-blue-600 text-white rounded-2xl px-4 py-2 text-sm">

              What is Leave Policy?

            </div>

          </div>

          <div className="flex">

            <div className="bg-zinc-100 rounded-2xl px-4 py-2 text-sm">

              Searching policies...

            </div>

          </div>

          <div className="flex gap-2 px-3">

            <motion.div
              animate={{
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                repeat: Infinity,
                duration: 1,
              }}
              className="w-2 h-2 rounded-full bg-blue-500"
            />

            <motion.div
              animate={{
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                repeat: Infinity,
                duration: 1,
                delay: .2,
              }}
              className="w-2 h-2 rounded-full bg-blue-500"
            />

            <motion.div
              animate={{
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                repeat: Infinity,
                duration: 1,
                delay: .4,
              }}
              className="w-2 h-2 rounded-full bg-blue-500"
            />

          </div>

        </div>

      </div>
    </motion.div>
  );
}

export default FloatingChat;