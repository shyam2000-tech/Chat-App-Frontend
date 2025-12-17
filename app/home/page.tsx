"use client";

import { useEffect, useState } from "react";
import axios from "axios";

interface Message {
  id: number;
  sender_id: number;
  receiver_id: number;
  message: string;
  created_at: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [userId, setUserId] = useState<number | null>(null);
  const [receiverId, setReceiverId] = useState<number | null>(null);

  useEffect(() => {
    const storedUserId = localStorage.getItem("user");

    if (!storedUserId) return;

    const uid = Number(storedUserId);
    setUserId(uid);

    if (uid === 1) setReceiverId(2);
    else if (uid === 2) setReceiverId(1);
  }, []);

  useEffect(() => {
    if (!receiverId) return;

    const fetchMessages = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/api/message/messages/${receiverId}`,
          { withCredentials: true }
        );
        setMessages(res.data.messages);
      } catch (err) {
        console.error("Fetch messages error", err);
      }
    };

    fetchMessages();
  }, [receiverId]);

  const handleSend = async () => {
    if (!newMessage.trim() || !receiverId) return;

    try {
      await axios.post(
        "http://localhost:5000/api/message/sent",
        {
          receiverId,
          message: newMessage,
        },
        { withCredentials: true }
      );

      setNewMessage("");

      const res = await axios.get(
        `http://localhost:5000/api/message/messages/${receiverId}`,
        { withCredentials: true }
      );
      setMessages(res.data.messages);
    } catch (err) {
      console.error("Send message error", err);
    }
  };

  if (!userId || !receiverId) {
    return <p className="text-center mt-10">Loading chat...</p>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg flex flex-col">
        {/* Header */}
        <div className="p-4 border-b font-semibold text-gray-700 text-center">
          Chat Your Partner
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 space-y-3 overflow-y-auto">
          {messages.length === 0 && (
            <p className="text-center text-gray-400">No messages yet</p>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`max-w-[75%] px-4 py-2 rounded-lg text-sm
                ${
                  msg.sender_id === userId
                    ? "bg-blue-600 text-white self-end"
                    : "bg-gray-200 text-gray-800 self-start"
                }`}
            >
              {msg.message}
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none"
          />
          <button
            onClick={handleSend}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
