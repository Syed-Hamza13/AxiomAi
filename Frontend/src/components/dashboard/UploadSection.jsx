import { useRef, useState } from "react";
import { Upload, FileText, Trash2 } from "lucide-react";

import { uploadPolicy } from "@/services/policy.service";

function UploadSection({ loadPolicies }) {
  const inputRef = useRef(null);

  const [files, setFiles] = useState([]);

  const [uploading, setUploading] = useState(false);

  const handleFiles = async (selectedFiles) => {
    if (!selectedFiles?.length) return;

    setUploading(true);

    try {
      const fileArray = Array.from(selectedFiles);

      const uploadedFiles = [];

      for (const file of fileArray) {
        const formData = new FormData();

        formData.append("policy", file);

        const response = await uploadPolicy(formData);

        uploadedFiles.push({
          id: response.policy._id,

          name: response.policy.originalFileName,

          size: (response.policy.fileSize / 1024).toFixed(2),

          status: response.policy.status,
        });
      }

      setFiles((prev) => [...prev, ...uploadedFiles]);

      await loadPolicies();

      alert("Policy uploaded successfully.");
    } catch (error) {
      console.error(error);

      alert(error.response?.data?.message || "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = (id) => {
    setFiles((prev) => prev.filter((file) => file.id !== id));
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
        Upload Policy Documents
      </h2>

      <p
        className="
        mt-1
        text-sm

        dark:text-zinc-400
        text-zinc-500
      "
      >
        Upload DOCX files for AI
      </p>

      <div
        onClick={() => inputRef.current.click()}
        className="
          mt-6
          border-2
          border-dashed

          dark:border-zinc-700
          border-zinc-300

          rounded-2xl
          p-10
          text-center
          cursor-pointer

          hover:border-emerald-500
          transition
        "
      >
        <input
          type="file"
          multiple
          hidden
          ref={inputRef}
          accept=".docx"
          onChange={(e) => handleFiles(e.target.files)}
        />

        <div className="flex justify-center">
          <div
            className="
            p-4
            rounded-2xl

            dark:bg-zinc-800
            bg-zinc-100
          "
          >
            <Upload className="w-8 h-8 text-emerald-500" />
          </div>
        </div>

        <p
          className="
          mt-4

          dark:text-zinc-200
          text-zinc-700
        "
        >
          Click to upload policy documents
        </p>

        <p
          className="
          mt-2
          text-sm

          dark:text-zinc-500
          text-zinc-400
        "
        >
          Supports multiple files
        </p>
      </div>

      {/* Loading */}

      {uploading && (
        <div
          className="
          mt-6
          flex
          items-center
          gap-3
        "
        >
          <div
            className="
            w-5
            h-5
            border-2
            border-emerald-500
            border-t-transparent
            rounded-full
            animate-spin
          "
          ></div>

          <p
            className="
            text-sm

            dark:text-zinc-300
            text-zinc-600
          "
          >
            Uploading policy...
          </p>
        </div>
      )}

      {/* Uploaded Files */}

      {files.length > 0 && (
        <div className="mt-8 space-y-3">
          <h3
            className="
            text-sm
            font-medium

            dark:text-zinc-300
            text-zinc-700
          "
          >
            Uploaded Documents
          </h3>

          {files.map((file) => (
            <div
              key={file.id}
              className="
                flex
                items-center
                justify-between

                rounded-xl
                border

                dark:border-zinc-800
                border-zinc-200

                dark:bg-zinc-800
                bg-zinc-50

                p-4
              "
            >
              <div className="flex items-center gap-3">
                <FileText
                  className="
                  w-5
                  h-5
                  text-emerald-500
                "
                />

                <div>
                  <p
                    className="
                    text-sm
                    font-medium

                    dark:text-white
                    text-zinc-900
                  "
                  >
                    {file.name}
                  </p>

                  <p
                    className="
                    text-xs

                    dark:text-zinc-400
                    text-zinc-500
                  "
                  >
                    {file.size} KB
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span
                  className="
                  text-xs
                  px-3
                  py-1
                  rounded-full

                  bg-emerald-100
                  text-emerald-700
                "
                >
                  {file.status}
                </span>

                <button
                  onClick={() => handleRemove(file.id)}
                  className="
                    dark:text-zinc-400
                    text-zinc-500

                    hover:text-red-500
                    transition
                  "
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UploadSection;
