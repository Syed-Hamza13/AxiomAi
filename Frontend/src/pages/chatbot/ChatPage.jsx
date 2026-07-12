import { useState } from "react";
import { useLocation } from "react-router-dom"; // <-- Naya import

import ChatHeader from "../../components/chatbot/ChatHeader";
import ChatContainer from "../../components/chatbot/ChatContainer";
import ChatInput from "../../components/chatbot/ChatInput";

function ChatPage() {
  const location = useLocation();
  // Agar kisi ne direct /chat access kiya toh default value empty hogi
  const companyId = location.state?.companyId; 
  const companyName = location.state?.companyName || "your company";

  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      // Greeting me company ka naam dynamically add kar diya
      message: `Hello. I can help you understand policies and SOPs for ${companyName}.`, 
    },
  ]);

  const handleSend = (text) => {
    const userMessage = {
      sender: "user",
      message: text,
    };

    setMessages((prev) => [...prev, userMessage]);

    // Backend call example comment: 
    // Yaha tum fetch() ya axios ka use karke companyId aur text backend ko bhejoge
    // Example: axios.post('/api/chat', { companyId: companyId, query: text })

    setTimeout(() => {
      const aiResponse = {
        sender: "assistant",
        message: "According to company policy section 3.2, temporary employees require manager approval before overtime claims.",
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1200);
  };

  return (
    <div className="w-full h-screen dark:bg-zinc-950 bg-zinc-100 flex flex-col">
      <ChatHeader companyName={companyName} /> {/* Agar chaaho toh header me bhi name pass kar do */}
      <ChatContainer messages={messages} />
      <ChatInput onSend={handleSend} />
    </div>
  );
}

export default ChatPage;