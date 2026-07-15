import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getChatbot } from "@/services/chatbot.service";

import ChatHeader from "../../components/chatbot/ChatHeader";
import ChatContainer from "../../components/chatbot/ChatContainer";
import ChatInput from "../../components/chatbot/ChatInput";

import { sendMessage } from "@/services/chat.service";
import { sendMessageStream } from "@/services/chat.service";

function ChatPage() {
  const { slug } = useParams();

  const [notFound, setNotFound] = useState(false);

  const [chatbot, setChatbot] = useState(null);

  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      message:
        "Hello. I can help you understand company policies and guidelines.",
    },
  ]);

  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    setNotFound(false);

    const loadChatbot = async () => {
      try {
        const response = await getChatbot(slug);

        setChatbot(response.chatbot);
        console.log("Chatbot loaded:", response.chatbot);
      } catch (error) {
        if (error.response?.status === 404) {
          setNotFound(true);
        } else {
          console.error(error);
        }
      }
    };

    loadChatbot();
  }, [slug]);

  const handleSend = async (text) => {
    if (!text.trim()) return;

    const userMessage = {
      sender: "user",
      message: text,
    };

    setMessages((prev) => [...prev, userMessage, { sender: "assistant", message: "" }]);
    setIsSending(true);

    try {
      // Naya stream function use karenge
      await sendMessageStream(slug, text, (newTextChunk) => {
        setMessages((prevMessages) => {
          const updatedMessages = [...prevMessages];
          const lastIndex = updatedMessages.length - 1;
          if (updatedMessages[lastIndex]?.sender === "assistant") {
            updatedMessages[lastIndex].message = newTextChunk;
          }
          return updatedMessages;
        });
      });
    } catch (error) {
      setMessages((prev) => {
        const updatedMessages = [...prev];
        const lastIndex = updatedMessages.length - 1;
        if (updatedMessages[lastIndex]?.sender === "assistant") {
          updatedMessages[lastIndex].message =
            "Sorry, something went wrong while connecting to the server.";
        }
        return updatedMessages;
      });
    } finally {
      setIsSending(false);
    }
  };

  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center dark:bg-zinc-950 bg-zinc-100">
        <div className="text-center">
          <h1 className="text-3xl font-bold dark:text-white text-zinc-900">
            Chatbot Not Found
          </h1>

          <p className="mt-3 text-zinc-500">
            The chatbot link is invalid or no longer exists.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen dark:bg-zinc-950 bg-zinc-100 flex flex-col">
      <ChatHeader chatbot={chatbot} />

      <ChatContainer messages={messages} isSending={isSending} />

      <ChatInput onSend={handleSend} isSending={isSending} />
    </div>
  );
}

export default ChatPage;
