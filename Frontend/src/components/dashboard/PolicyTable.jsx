import { Trash2, LoaderCircle } from "lucide-react";
import { useState } from "react";

import { deletePolicy } from "@/services/policy.service";

function PolicyTable({
  policies,
  loading,
  loadPolicies,
}) {

  const [deletingId, setDeletingId] = useState(null);

  const statusClasses = {

    READY:
      "bg-emerald-100 text-emerald-700",

    PROCESSING:
      "bg-amber-100 text-amber-700",

    UPLOADED:
      "bg-blue-100 text-blue-700",

    FAILED:
      "bg-red-100 text-red-700",

  };

  const handleDelete = async (policyId) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete this policy?"
    );

    if (!confirmDelete) return;

    try {

      setDeletingId(policyId);

      await deletePolicy(policyId);

      await loadPolicies();

    } catch (error) {

      console.error(error);

      alert("Unable to delete policy.");

    } finally {

      setDeletingId(null);

    }

  };

  return (
    <div
      className="
        rounded-2xl
        border
        dark:border-zinc-800
        border-zinc-200
        dark:bg-zinc-900
        bg-white
        p-6
      "
    >
      <h2
        className="
          text-lg
          font-semibold
          dark:text-white
          text-zinc-900
        "
      >
        Uploaded Policies
      </h2>

      <div className="mt-6 overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr
              className="
                border-b
                dark:border-zinc-800
                border-zinc-200
              "
            >

              <th className="text-left pb-4 dark:text-zinc-300 text-zinc-700">
                File
              </th>

              <th className="text-left pb-4 dark:text-zinc-300 text-zinc-700">
                Status
              </th>

              <th className="text-left pb-4 dark:text-zinc-300 text-zinc-700">
                Upload Date
              </th>

              <th className="text-center pb-4 dark:text-zinc-300 text-zinc-700">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>

                <td
                  colSpan="4"
                  className="py-8 text-center text-zinc-500"
                >
                  Loading...
                </td>

              </tr>

            ) : policies.length === 0 ? (

              <tr>

                <td
                  colSpan="4"
                  className="py-8 text-center text-zinc-500"
                >
                  No policies uploaded.
                </td>

              </tr>

            ) : (

              policies.map((policy) => (

                <tr
                  key={policy._id}
                  className="
                    border-b
                    dark:border-zinc-800
                    border-zinc-200
                  "
                >

                  <td
                    className="
                      py-4
                      dark:text-white
                      text-zinc-900
                    "
                  >
                    {policy.originalFileName}
                  </td>

                  <td className="py-4">

                    <span
                      className={`
                        px-3
                        py-1
                        rounded-full
                        text-xs
                        ${statusClasses[policy.status]}
                      `}
                    >
                      {policy.status}
                    </span>

                  </td>

                  <td
                    className="
                      py-4
                      dark:text-zinc-400
                      text-zinc-500
                    "
                  >
                    {new Date(policy.createdAt).toLocaleDateString()}
                  </td>

                  <td className="py-4 text-center">

                    <button

                      onClick={() => handleDelete(policy._id)}

                      disabled={deletingId === policy._id}

                      className="
                        text-red-500
                        hover:text-red-700
                        transition
                        disabled:opacity-50
                        cursor-pointer
                      "

                    >

                      {

                        deletingId === policy._id ? (

                          <LoaderCircle
                            size={18}
                            className="animate-spin"
                          />

                        ) : (

                          <Trash2 size={18} />

                        )

                      }

                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default PolicyTable;