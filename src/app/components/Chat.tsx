"use client";
import React, { useState, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const Chat: React.FC = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [typingMessage, setTypingMessage] = useState(""); // new state

  useEffect(() => {
    // if AI replied and content in typingMessage, type it gradually
    if (typingMessage) {
      let index = 0;
      const interval = setInterval(() => {
        index++;
        setMessages((prev) => {
          const last = prev[prev.length - 1];

          // only modify last assistant message
          if (last?.role === "assistant") {
            const updated = [...prev.slice(0, -1), { ...last, content: typingMessage.slice(0, index) }];
            return updated;
          }
          return prev;
        });

        if (index >= typingMessage.length) {
          clearInterval(interval);
          setTypingMessage("");
          setLoading(false);
        }
      }, 30); // speed in ms between characters (30ms = fast)
    }
  }, [typingMessage]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages: Message[] = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: newMessages }),
    });

    const data = await response.json();

    // Instead of showing full reply immediately, create placeholder assistant message
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);
    setTypingMessage(data.reply);
  };

  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex flex-col flex-1 overflow-y-auto space-y-2 p-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={msg.role === "user" ? "text-right text-white" : "text-left text-green-400"}
          >
            {msg.content}
          </div>
        ))}
        {loading && typingMessage === "" && (
          <div className="text-left text-gray-400">Typing...</div>
        )}
      </div>

      <div className="flex items-center justify-center w-full h-14 mt-auto">
        <div className="rounded-l-3xl bg-[#1e1e1e] w-10 h-14"></div>
        <input
          type="text"
          placeholder="Ask Anything"
          className="w-full h-14 bg-[#1e1e1e] focus:outline-none text-white px-4"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <div
          className="rounded-r-3xl bg-[#1e1e1e] w-10 h-14 flex items-center justify-center cursor-pointer"
          onClick={sendMessage}
        >
          ➤
        </div>
      </div>
    </div>
  );
};

export default Chat;
