import { motion } from "framer-motion";
import {
  Bot,
  Link,
  Files,
  Upload,
  Activity,
  Copy,
} from "lucide-react";

function DashboardPreview() {
  return (
    <section className="py-32 bg-white">

      <div className="max-w-7xl mx-auto px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <p className="uppercase tracking-widest text-blue-600 font-semibold">
            Dashboard
          </p>

          <h2 className="mt-4 text-5xl font-black text-zinc-900">
            Manage Everything
            <br />
            From One Workspace
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-zinc-600 text-lg leading-8">
            Upload policies, monitor processing,
            manage chatbot links and build your
            enterprise knowledge base from a single dashboard.
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: .95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="
            mt-20
            rounded-[32px]
            border
            border-zinc-200
            bg-white
            shadow-2xl
            overflow-hidden
          "
        >

          {/* Header */}

          <div className="h-16 border-b border-zinc-200 flex items-center justify-between px-8">

            <div className="font-bold text-xl">
              Workspace Dashboard
            </div>

            <div className="w-10 h-10 rounded-full bg-blue-600" />

          </div>

          <div className="p-8 space-y-8">

            {/* Workspace */}

            <div className="rounded-3xl border border-zinc-200 p-6">

              <h3 className="font-bold text-xl">
                Workspace Overview
              </h3>

              <div className="grid md:grid-cols-3 gap-6 mt-6">

                <div>

                  <p className="text-zinc-500 text-sm">
                    Company
                  </p>

                  <p className="font-semibold mt-2">
                    Eklavya Foundation
                  </p>

                </div>

                <div>

                  <p className="text-zinc-500 text-sm">
                    Chatbot
                  </p>

                  <div className="flex items-center gap-2 mt-2">

                    <Bot
                      className="text-blue-600"
                      size={18}
                    />

                    Policy Assistant

                  </div>

                </div>

                <div>

                  <p className="text-zinc-500 text-sm">
                    URL
                  </p>

                  <div className="flex items-center gap-3 mt-2">

                    <Link
                      size={16}
                    />

                    /chat/eklavya

                    <Copy
                      size={16}
                    />

                  </div>

                </div>

              </div>

            </div>

            {/* Stats */}

            <div className="grid md:grid-cols-3 gap-6">

              <div className="rounded-2xl border p-6">

                <Files
                  className="text-blue-600"
                />

                <h3 className="mt-5 text-3xl font-black">
                  24
                </h3>

                <p className="text-zinc-500">
                  Policies
                </p>

              </div>

              <div className="rounded-2xl border p-6">

                <Upload
                  className="text-blue-600"
                />

                <h3 className="mt-5 text-3xl font-black">
                  21
                </h3>

                <p className="text-zinc-500">
                  Ready
                </p>

              </div>

              <div className="rounded-2xl border p-6">

                <Activity
                  className="text-green-600"
                />

                <h3 className="mt-5 text-3xl font-black">
                  Online
                </h3>

                <p className="text-zinc-500">
                  AI Status
                </p>

              </div>

            </div>

            {/* Upload */}

            <div
              className="
                rounded-3xl
                border-2
                border-dashed
                border-zinc-300
                py-16
                text-center
              "
            >

              <Upload
                className="mx-auto text-blue-600"
                size={40}
              />

              <h3 className="mt-5 font-semibold text-xl">
                Drag & Drop Policies
              </h3>

              <p className="mt-2 text-zinc-500">
                DOCX files supported
              </p>

            </div>

            {/* Table */}

            <div className="rounded-3xl border border-zinc-200">

              <table className="w-full">

                <thead>

                  <tr className="border-b">

                    <th className="text-left px-6 py-4">
                      File
                    </th>

                    <th className="text-left">
                      Status
                    </th>

                    <th className="text-left">
                      Uploaded
                    </th>

                  </tr>

                </thead>

                <tbody>

                  <tr>

                    <td className="px-6 py-5">
                      Leave Policy.docx
                    </td>

                    <td>

                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">

                        READY

                      </span>

                    </td>

                    <td>

                      Today

                    </td>

                  </tr>

                  <tr>

                    <td className="px-6 py-5">
                      Anti Bribery.docx
                    </td>

                    <td>

                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">

                        READY

                      </span>

                    </td>

                    <td>

                      Yesterday

                    </td>

                  </tr>

                </tbody>

              </table>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default DashboardPreview;