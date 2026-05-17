import React, { useState, useRef, useEffect } from "react";
import { askAI } from "../services/aiService";

const C = {
  panel: "#0c1018",
  surface: "#141c2a",
  surface2: "#1a2436",
  border: "rgba(99,140,220,0.15)",
  text: "#e8ecf4",
  muted: "#8899b4",
  dim: "#4d6080",
  accent: "#4f9ef8",
  accent2: "#7b6ef8",
};

function AiTutor({ topic, currentStep }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Hi! I am your VisLearn AI tutor. You are currently watching **${topic}**. Ask me anything about this topic and I will explain it simply with real world examples! 🎓`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Auto scroll to bottom when new message arrives
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Update welcome message when topic changes
  useEffect(() => {
    setMessages([
      {
        role: "assistant",
        content: `Hi! I am your VisLearn AI tutor. You are watching **${topic}**. Ask me anything! 🎓`,
      },
    ]);
  }, [topic]);

  async function handleSend() {
    const text = input.trim();
    if (!text || loading) return;

    // Add user message
    const userMsg = { role: "user", content: text };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    // Build message history for API
    // Only send last 6 messages to save tokens
    const apiMessages = updatedMessages
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    // Get AI response
    const response = await askAI(apiMessages, topic, currentStep);

    setMessages((prev) => [...prev, { role: "assistant", content: response }]);
    setLoading(false);
  }

  // Send on Enter key
  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  // Quick question buttons
  const quickQuestions = [
    "Explain this simply",
    "Give me a real world example",
    "What is the time complexity?",
    "Why is this important?",
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: C.panel,
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        overflow: "hidden",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          padding: "14px 18px",
          background: C.surface,
          borderBottom: `1px solid ${C.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "linear-gradient(135deg,#7b6ef8,#4f9ef8)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 15,
            }}
          >
            🤖
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>
              VisLearn AI
            </div>
            <div
              style={{
                fontSize: 11,
                color: "#4ff8b8",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <div
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: "#4ff8b8",
                  animation: "pulse 2s infinite",
                }}
              />
              Online — Watching {topic}
            </div>
          </div>
        </div>
        <button
          onClick={() => setIsOpen((p) => !p)}
          style={{
            background: "transparent",
            border: "none",
            color: C.dim,
            cursor: "pointer",
            fontSize: 16,
            padding: 4,
          }}
        >
          {isOpen ? "▼" : "▲"}
        </button>
      </div>

      {isOpen && (
        <>
          {/* MESSAGES */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: 16,
              display: "flex",
              flexDirection: "column",
              gap: 12,
              minHeight: 0,
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 8,
                  flexDirection: msg.role === "user" ? "row-reverse" : "row",
                  alignItems: "flex-start",
                }}
              >
                {/* Avatar */}
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    flexShrink: 0,
                    background:
                      msg.role === "user"
                        ? "linear-gradient(135deg,#f87b4f,#f8b84f)"
                        : "linear-gradient(135deg,#7b6ef8,#4f9ef8)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 12,
                  }}
                >
                  {msg.role === "user" ? "👤" : "🤖"}
                </div>

                {/* Bubble */}
                <div
                  style={{
                    maxWidth: "80%",
                    padding: "10px 14px",
                    borderRadius:
                      msg.role === "user"
                        ? "14px 14px 4px 14px"
                        : "14px 14px 14px 4px",
                    background:
                      msg.role === "user" ? "rgba(79,158,248,0.1)" : C.surface2,
                    border:
                      msg.role === "user"
                        ? "1px solid rgba(79,158,248,0.2)"
                        : `1px solid ${C.border}`,
                    fontSize: 13.5,
                    color: C.text,
                    lineHeight: 1.65,
                  }}
                >
                  {/* Render bold text */}
                  {msg.content.split("**").map((part, j) =>
                    j % 2 === 1 ? (
                      <strong key={j} style={{ color: C.accent }}>
                        {part}
                      </strong>
                    ) : (
                      <span key={j}>{part}</span>
                    ),
                  )}
                </div>
              </div>
            ))}

            {/* LOADING DOTS */}
            {loading && (
              <div
                style={{ display: "flex", gap: 8, alignItems: "flex-start" }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg,#7b6ef8,#4f9ef8)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 12,
                    flexShrink: 0,
                  }}
                >
                  🤖
                </div>
                <div
                  style={{
                    padding: "12px 16px",
                    background: C.surface2,
                    border: `1px solid ${C.border}`,
                    borderRadius: "14px 14px 14px 4px",
                    display: "flex",
                    gap: 4,
                    alignItems: "center",
                  }}
                >
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: C.accent,
                        animation: `bounce 1s infinite ${i * 0.15}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* QUICK QUESTIONS */}
          <div
            style={{
              padding: "8px 12px",
              display: "flex",
              gap: 6,
              flexWrap: "wrap",
              borderTop: `1px solid ${C.border}`,
              flexShrink: 0,
            }}
          >
            {quickQuestions.map((q) => (
              <button
                key={q}
                onClick={() => {
                  setInput(q);
                  inputRef.current?.focus();
                }}
                style={{
                  padding: "4px 10px",
                  background: C.surface,
                  border: `1px solid ${C.border}`,
                  borderRadius: 20,
                  fontSize: 11,
                  color: C.muted,
                  cursor: "pointer",
                  transition: "all 0.15s",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = C.accent;
                  e.target.style.color = C.accent;
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = C.border;
                  e.target.style.color = C.muted;
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* INPUT */}
          <div
            style={{
              padding: "12px 14px",
              borderTop: `1px solid ${C.border}`,
              display: "flex",
              gap: 8,
              flexShrink: 0,
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about this topic..."
              disabled={loading}
              style={{
                flex: 1,
                padding: "10px 14px",
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 10,
                color: C.text,
                fontSize: 13,
                outline: "none",
                fontFamily: "system-ui, sans-serif",
                opacity: loading ? 0.6 : 1,
              }}
              onFocus={(e) => (e.target.style.borderColor = C.accent)}
              onBlur={(e) => (e.target.style.borderColor = C.border)}
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: input.trim() ? C.accent : C.surface,
                border: "none",
                color: "#fff",
                fontSize: 16,
                cursor: input.trim() ? "pointer" : "not-allowed",
                transition: "all 0.2s",
                flexShrink: 0,
                opacity: loading ? 0.6 : 1,
              }}
            >
              ↑
            </button>
          </div>
        </>
      )}

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
      `}</style>
    </div>
  );
}

export default AiTutor;
