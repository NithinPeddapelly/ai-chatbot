import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { useSubscription, useMutation, gql } from "@apollo/client";
import { Layout } from "../components/Layout";
import { Send, Bot, User } from "lucide-react";
import toast from "react-hot-toast";

const MESSAGES_SUBSCRIPTION = gql`
  subscription MessagesSubscription($chat_id: uuid!) {
    messages(
      where: { chat_id: { _eq: $chat_id } }
      order_by: [{ created_at: asc }]
    ) {
      id
      sender
      content
      created_at
    }
  }
`;

const INSERT_MESSAGE = gql`
  mutation InsertMessage($chat_id: uuid!, $content: String!) {
    insert_messages_one(
      object: { chat_id: $chat_id, sender: "user", content: $content }
    ) {
      id
    }
  }
`;

const SEND_MESSAGE = gql`
  mutation SendMessage($chat_id: uuid!, $content: String!) {
    sendMessage(input: { chat_id: $chat_id, content: $content }) {
      success
      bot_reply
    }
  }
`;

interface Message {
  id: string;
  sender: "user" | "bot";
  content: string;
  created_at: string;
}

export const MessagesPage: React.FC = () => {
  const { chat_id } = useParams<{ chat_id: string }>();
  const [messageText, setMessageText] = useState("");
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data, loading, error } = useSubscription<{ messages: Message[] }>(
    MESSAGES_SUBSCRIPTION,
    {
      variables: { chat_id },
      onError: (error) => {
        console.error("Subscription error:", error);
        toast.error("Failed to load messages");
      },
    }
  );

  const [insertMessage] = useMutation(INSERT_MESSAGE);
  const [sendMessage] = useMutation(SEND_MESSAGE);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [data?.messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() || !chat_id || sending) return;

    const content = messageText.trim(); // ✅ renamed
    setMessageText("");
    setSending(true);

    try {
      // Insert user message
      await insertMessage({
        variables: { chat_id, content },
      });

      // Trigger bot reply
      await sendMessage({
        variables: { chat_id, content },
      });
    } catch (error) {
      console.error("Message send error:", error);
      toast.error("Failed to send message");
      setMessageText(content);
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <Layout title="Messages">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="Messages">
        <div className="text-center py-16">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Failed to load messages
          </h3>
          <p className="text-gray-500">
            There was an error connecting to the server.
          </p>
        </div>
      </Layout>
    );
  }

  const messages = data?.messages || [];

  return (
    <Layout title="Chat">
      <div className="flex flex-col h-[calc(100vh-12rem)]">
        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-500">
              <div className="text-center">
                <Bot className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p>No messages yet. Start a conversation!</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md flex items-start space-x-2 ${
                      message.sender === "user"
                        ? "flex-row-reverse space-x-reverse"
                        : ""
                    }`}
                  >
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        message.sender === "user"
                          ? "bg-blue-500"
                          : "bg-gray-400"
                      }`}
                    >
                      {message.sender === "user" ? (
                        <User className="h-4 w-4 text-white" />
                      ) : (
                        <Bot className="h-4 w-4 text-white" />
                      )}
                    </div>
                    <div
                      className={`px-4 py-2 rounded-lg ${
                        message.sender === "user"
                          ? "bg-blue-500 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">
                        {message.content}
                      </p>
                      <p
                        className={`text-xs mt-1 ${
                          message.sender === "user"
                            ? "text-blue-100"
                            : "text-gray-500"
                        }`}
                      >
                        {new Date(message.created_at).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Message Input */}
        <form onSubmit={handleSendMessage} className="flex space-x-2">
          <input
            type="text"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={sending}
          />
          <button
            type="submit"
            disabled={!messageText.trim() || sending}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-1"
          >
            {sending ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Send</span>
              </>
            )}
          </button>
        </form>
      </div>
    </Layout>
  );
};
