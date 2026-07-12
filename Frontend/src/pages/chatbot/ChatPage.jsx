import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getChatbot } from "@/services/chatbot.service";

import ChatHeader from "../../components/chatbot/ChatHeader";
import ChatContainer from "../../components/chatbot/ChatContainer";
import ChatInput from "../../components/chatbot/ChatInput";

function ChatPage() {
  const { slug } = useParams();

  const [notFound, setNotFound] = useState(false);

  const [chatbot, setChatbot] = useState(null);

  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      message: "Hello. I can help you understand company policies and SOPs.",
    },
  ]);

  useEffect(() => {
    setNotFound(false);

    const loadChatbot = async () => {
      try {
        const response = await getChatbot(slug);

        setChatbot(response.chatbot);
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

  const handleSend = (text) => {
    const userMessage = {
      sender: "user",
      message: text,
    };

    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => {
      const aiResponse = {
        sender: "assistant",
        message:
          "According to company policy section 3.2, temporary employees require manager approval before overtime claims.",
      };

      setMessages((prev) => [...prev, aiResponse]);
    }, 1200);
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

      <ChatContainer messages={messages} />

      <ChatInput onSend={handleSend} />
    </div>
  );
}

export default ChatPage;
