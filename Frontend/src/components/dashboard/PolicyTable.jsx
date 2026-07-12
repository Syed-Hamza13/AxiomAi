

function PolicyTable({
  policies,
  loading,
}) {
  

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
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="3" className="py-8 text-center text-zinc-500">
                  Loading...
                </td>
              </tr>
            ) : policies.length === 0 ? (
              <tr>
                <td colSpan="3" className="py-8 text-center text-zinc-500">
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
                      className="
              px-3
              py-1
              rounded-full
              text-xs
              bg-emerald-100
              text-emerald-700
            "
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
