"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Trash2, RefreshCw, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Message {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  const fetchMessages = () => {
    setLoading(true);
    fetch("/api/admin/messages")
      .then((res) => res.json())
      .then((data) => {
        setMessages(data.messages || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const markRead = async (id: string) => {
    await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isRead: true }),
    });
    fetchMessages();
  };

  const deleteMessage = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    if (selectedMessage?.id === id) setSelectedMessage(null);
    fetchMessages();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-500 mt-1">Contact form submissions</p>
        </div>
        <Button onClick={fetchMessages} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" /> Refresh
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-1 space-y-2">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0c4a6e]" />
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center py-12 text-gray-400 bg-white rounded-xl border">No messages.</div>
          ) : (
            messages.map((msg, i) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => { setSelectedMessage(msg); if (!msg.isRead) markRead(msg.id); }}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedMessage?.id === msg.id
                    ? "border-[#0c4a6e] bg-blue-50"
                    : msg.isRead
                    ? "bg-white border-gray-100 hover:bg-gray-50"
                    : "bg-white border-l-4 border-l-[#0c4a6e] border-gray-100 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="min-w-0">
                    <p className={`text-sm font-medium truncate ${msg.isRead ? "text-gray-700" : "text-gray-900"}`}>
                      {msg.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">{msg.subject}</p>
                  </div>
                  {!msg.isRead && (
                    <span className="h-2 w-2 rounded-full bg-[#0c4a6e] shrink-0 mt-1.5" />
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(msg.createdAt).toLocaleDateString()}
                </p>
              </motion.div>
            ))
          )}
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-2">
          {selectedMessage ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{selectedMessage.subject}</h2>
                  <p className="text-sm text-gray-500 mt-1">
                    From <span className="font-medium text-gray-700">{selectedMessage.name}</span> · {selectedMessage.email}
                  </p>
                </div>
                <Button size="sm" variant="ghost" className="text-gray-400 hover:text-red-600" onClick={() => deleteMessage(selectedMessage.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex gap-4 mb-4 text-sm text-gray-500">
                {selectedMessage.phone && <span>Phone: {selectedMessage.phone}</span>}
                <span>Date: {new Date(selectedMessage.createdAt).toLocaleString()}</span>
              </div>
              <div className="border-t border-gray-100 pt-4">
                <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{selectedMessage.message}</p>
              </div>
              <div className="border-t border-gray-100 pt-4 mt-4">
                <a href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`} className="text-sm text-[#0c4a6e] hover:underline font-medium">
                  Reply via Email →
                </a>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center text-gray-400">
              <Mail className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>Select a message to read</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
