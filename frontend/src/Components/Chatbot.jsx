import React, { useState } from "react";
import { FaComments, FaTimes, FaPaperPlane } from "react-icons/fa";
import "./styles.css";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi 👋! I’m CityConnect Assistant. Ask me about reporting or tracking issues!" },
  ]);
  const [loading, setLoading] = useState(false);

  const GEMINI_API_KEY = "AIzaSyCqk30w0DADu_s6UI1l9xTlwn72ZXR1bos"; 
  const MODEL_NAME = "gemini-2.0-flash";

  const systemInstructionText = `
  You are CityConnect Assistant 🤖.
  Your job is to answer ONLY about CityConnect app and its features:
  - How to report issues (potholes, garbage, water leaks etc.)
  - How to upload pictures when reporting
  - How to track complaints
  - How polls and feedback work
  - Transparency features (public dashboard, acknowledgement)
  - Community engagement (discussion boards, recognition badges)

  If user asks anything outside these topics (like weather, movies, coding), reply:
  "⚠ I only help with CityConnect app. Please ask about reporting, tracking, or community features."
  `;

  const toggleChat = () => setIsOpen(!isOpen);

  const askAI = async () => {
    if (!question.trim()) {
      setMessages((prev) => [...prev, { from: "bot", text: "⚠ Please enter your CityConnect question!" }]);
      return;
    }

    setLoading(true);
    setMessages((prev) => [...prev, { from: "user", text: question }]);

    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${GEMINI_API_KEY}`;

    const requestBody = {
      contents: [{ role: "user", parts: [{ text: question }] }],
      systemInstruction: { parts: [{ text: systemInstructionText }] },
    };

    setQuestion("");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error?.message || "API request failed");
      }

      const data = await res.json();
      const text =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "⚠ No response from AI";

      setMessages((prev) => [...prev, { from: "bot", text }]);
    } catch (err) {
      setMessages((prev) => [...prev, { from: "bot", text: "❌ Error: " + err.message }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-container fixed bottom-5 right-5">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={toggleChat}
          className="chatbot-btn"
          aria-label="Open Chatbot"
        >
          <FaComments size={24} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window shadow-lg border rounded-lg">
          {/* Header */}
          <div className="chatbot-header">
            <span>💬 CityConnect Assistant</span>
            <button onClick={toggleChat} className="close-btn">
              <FaTimes />
            </button>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`message ${msg.from === "user" ? "user" : "bot"}`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="chatbot-input">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about CityConnect..."
              onKeyDown={(e) => e.key === "Enter" && askAI()}
            />
            <button onClick={askAI} disabled={loading}>
              {loading ? "..." : <FaPaperPlane />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
