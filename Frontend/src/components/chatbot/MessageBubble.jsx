import { useState } from "react";
import { useTheme } from "next-themes";
import ReactMarkdown from "react-markdown"; // <-- Naya import formatting ke liye
import remarkGfm from "remark-gfm";

function MessageBubble({
  message,
  sender,
  loading = false,
}) {
  const { theme } = useTheme();
  const isUser = sender === "user";
  const [expanded, setExpanded] = useState(false);

  // 1. Loading State (Animated Dots)
  if (loading) {
    return (
      <div className="w-full py-2">
        <div className="flex gap-2 px-2 items-center">
          <div className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce"></div>
          <div
            className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce"
            style={{ animationDelay: "150ms" }}
          ></div>
          <div
            className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce"
            style={{ animationDelay: "300ms" }}
          ></div>
        </div>
      </div>
    );
  }

  // 2. User Message Design
  if (isUser) {
    const isLongMessage = message.length > 280;

    return (
      <div className="w-full flex justify-end my-2">
        <div
          className={`
            max-w-[75%]
            px-4
            py-3
            rounded-2xl
            text-sm
            leading-6
            transition-colors
            shadow-sm
            ${
              theme === "dark" 
                ? "bg-emerald-700 text-white rounded-tr-none"
                : "bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-tr-none"
            }
          `}
        >
          <div
            className={`
              overflow-hidden
              transition-all
              duration-300
              ${expanded ? "max-h-[1000px]" : "max-h-[140px]"}
            `}
          >
            {message}
          </div>

          {isLongMessage && (
            <button
              onClick={() => setExpanded(!expanded)}
              className={`
                mt-2
                text-xs
                font-semibold
                transition
                ${
                  theme === "dark"
                    ? "text-emerald-100 hover:text-white"
                    : "text-emerald-700 hover:text-emerald-900"
                }
              `}
            >
              {expanded ? "Show less" : "Show more"}
            </button>
          )}
        </div>
      </div>
    );
  }

  // 3. Assistant/Bot Message Design (Well Formatted Markdown)
  return (
    <div className="w-full my-4 flex justify-start">
      <div
        className={`
          max-w-[85%]
          w-full
          px-4
          py-3
          rounded-2xl
          text-sm
          rounded-tl-none
          dark:bg-zinc-900/50
          bg-white
          border
          dark:border-zinc-800
          border-zinc-200
          shadow-sm
          whitespace-pre-wrap
          break-words
          
          /* Tailwind Prose classes explicitly for structured document look */
          prose 
          prose-sm 
          max-w-none 
          dark:prose-invert 
          prose-headings:font-bold 
          prose-headings:text-zinc-900 
          dark:prose-headings:text-zinc-100
          prose-p:leading-6 
          prose-p:my-2
          prose-ul:list-disc 
          prose-ol:list-decimal
          prose-li:my-1
          prose-strong:text-blue-600
          dark:prose-strong:text-blue-400
        `}
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{message}</ReactMarkdown>
      </div>
    </div>
  );
}

export default MessageBubble;