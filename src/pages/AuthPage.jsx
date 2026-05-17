import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const C = {
  bg: "#060910",
  panel: "#0c1018",
  surface: "#141c2a",
  border: "rgba(99,140,220,0.15)",
  text: "#e8ecf4",
  muted: "#8899b4",
  dim: "#4d6080",
};

const inputStyle = {
  width: "100%",
  padding: "12px 16px",
  background: "#141c2a",
  border: "1px solid rgba(99,140,220,0.15)",
  borderRadius: 10,
  color: "#e8ecf4",
  fontSize: 15,
  outline: "none",
  fontFamily: "system-ui, sans-serif",
};

function AuthPage() {
  const { login, signup } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (isLogin) {
        login(email, password);
        setSuccess("Logged in successfully! Redirecting...");
        setTimeout(() => {
          window.location.href = "/";
        }, 1000);
      } else {
        if (!name.trim()) {
          setError("Please enter your name.");
          setLoading(false);
          return;
        }
        signup(name, email, password);
        setSuccess("Account created! Redirecting...");
        setTimeout(() => {
          window.location.href = "/";
        }, 1000);
      }
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  return (
    <div
      style={{
        background: C.bg,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
        padding: 24,
      }}
    >
      {/* BACKGROUND */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(79,158,248,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(79,158,248,0.04) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        style={{
          position: "fixed",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "rgba(79,158,248,0.06)",
          filter: "blur(80px)",
          top: -100,
          left: -100,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "fixed",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(123,110,248,0.06)",
          filter: "blur(80px)",
          bottom: -50,
          right: -50,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      {/* CARD */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          background: C.panel,
          border: `1px solid ${C.border}`,
          borderRadius: 20,
          padding: "40px 36px",
          width: "100%",
          maxWidth: 420,
        }}
      >
        {/* LOGO */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>⚡</div>
          <h1
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: C.text,
              letterSpacing: "-1px",
              margin: 0,
            }}
          >
            Vis<span style={{ color: "#4f9ef8" }}>Learn</span>
          </h1>
          <p
            style={{
              color: C.muted,
              fontSize: 14,
              marginTop: 8,
              lineHeight: 1.5,
            }}
          >
            {isLogin
              ? "Welcome back! Sign in to continue learning."
              : "Create your free account and start visualizing."}
          </p>
        </div>

        {/* TAB SWITCHER */}
        <div
          style={{
            display: "flex",
            background: C.surface,
            borderRadius: 10,
            padding: 4,
            marginBottom: 28,
          }}
        >
          {["Sign In", "Sign Up"].map((tab, i) => (
            <button
              key={tab}
              onClick={() => {
                setIsLogin(i === 0);
                setError("");
                setSuccess("");
              }}
              style={{
                flex: 1,
                padding: "10px",
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
                fontSize: 14,
                fontWeight: 600,
                transition: "all 0.2s",
                background: (i === 0) === isLogin ? "#4f9ef8" : "transparent",
                color: (i === 0) === isLogin ? "#fff" : C.muted,
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          {/* Name — only for signup */}
          {!isLogin && (
            <div>
              <label
                style={{
                  fontSize: 12,
                  color: C.dim,
                  display: "block",
                  marginBottom: 7,
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#4f9ef8")}
                onBlur={(e) =>
                  (e.target.style.borderColor = "rgba(99,140,220,0.15)")
                }
              />
            </div>
          )}

          {/* Email */}
          <div>
            <label
              style={{
                fontSize: 12,
                color: C.dim,
                display: "block",
                marginBottom: 7,
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "#4f9ef8")}
              onBlur={(e) =>
                (e.target.style.borderColor = "rgba(99,140,220,0.15)")
              }
            />
          </div>

          {/* Password */}
          <div>
            <label
              style={{
                fontSize: 12,
                color: C.dim,
                display: "block",
                marginBottom: 7,
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "#4f9ef8")}
              onBlur={(e) =>
                (e.target.style.borderColor = "rgba(99,140,220,0.15)")
              }
            />
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div
              style={{
                background: "rgba(248,123,79,0.08)",
                border: "1px solid rgba(248,123,79,0.25)",
                borderRadius: 8,
                padding: "10px 14px",
                fontSize: 13,
                color: "#f87b4f",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              ⚠️ {error}
            </div>
          )}

          {/* SUCCESS MESSAGE */}
          {success && (
            <div
              style={{
                background: "rgba(79,248,184,0.08)",
                border: "1px solid rgba(79,248,184,0.25)",
                borderRadius: 8,
                padding: "10px 14px",
                fontSize: 13,
                color: "#4ff8b8",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              ✅ {success}
            </div>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "13px",
              background: "#4f9ef8",
              border: "none",
              borderRadius: 10,
              color: "#fff",
              fontSize: 15,
              fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
              marginTop: 4,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              if (!loading) e.target.style.background = "#3d8fe8";
            }}
            onMouseLeave={(e) => (e.target.style.background = "#4f9ef8")}
          >
            {loading
              ? "Please wait..."
              : isLogin
                ? "Sign In →"
                : "Create Free Account →"}
          </button>
        </form>

        {/* FEATURES LIST */}
        <div
          style={{
            marginTop: 28,
            padding: "16px 0",
            borderTop: "1px solid rgba(99,140,220,0.1)",
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: C.dim,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: 12,
            }}
          >
            Free account includes
          </div>
          {[
            "✅ Access to all visualizations",
            "✅ Progress tracking",
            "✅ AI explanations",
            "✅ Quiz system",
            "✅ No credit card needed",
          ].map((item) => (
            <div
              key={item}
              style={{ fontSize: 13, color: C.muted, padding: "4px 0" }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* BACK LINK */}
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <a
            href="/"
            style={{ fontSize: 13, color: C.dim, textDecoration: "none" }}
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
