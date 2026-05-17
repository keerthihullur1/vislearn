import React from "react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  function handleLogout() {
    logout();
    window.location.href = "/";
  }

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 48px",
        height: 64,
        background: "rgba(6,9,16,0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(99,140,220,0.12)",
      }}
    >
      {/* LOGO */}
      <a
        href="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          textDecoration: "none",
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 8,
            background: "linear-gradient(135deg,#4f9ef8,#7b6ef8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
          }}
        >
          ⚡
        </div>
        <span style={{ fontWeight: 800, fontSize: 20, color: "#e8ecf4" }}>
          Vis<span style={{ color: "#4f9ef8" }}>Learn</span>
        </span>
      </a>

      {/* NAV LINKS */}
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        {[
          { label: "Subjects", href: "/#subjects" },
          { label: "Features", href: "/#features" },
          { label: "Visualizers", href: "/sort/bubble" },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            style={{
              color: "#8899b4",
              textDecoration: "none",
              fontSize: 14,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#e8ecf4")}
            onMouseLeave={(e) => (e.target.style.color = "#8899b4")}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* RIGHT SIDE */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {user ? (
          // LOGGED IN STATE
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Avatar circle */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(79,158,248,0.08)",
                border: "1px solid rgba(79,158,248,0.2)",
                borderRadius: 20,
                padding: "6px 12px",
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#4f9ef8,#7b6ef8)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#fff",
                }}
              >
                {user.avatar || user.name[0].toUpperCase()}
              </div>
              <span
                style={{
                  fontSize: 13,
                  color: "#8899b4",
                  maxWidth: 120,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {user.name}
              </span>
            </div>
            <button
              onClick={handleLogout}
              style={{
                padding: "8px 16px",
                background: "transparent",
                border: "1px solid rgba(99,140,220,0.2)",
                borderRadius: 8,
                color: "#8899b4",
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = "rgba(248,123,79,0.4)";
                e.target.style.color = "#f87b4f";
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = "rgba(99,140,220,0.2)";
                e.target.style.color = "#8899b4";
              }}
            >
              Sign Out
            </button>
          </div>
        ) : (
          // LOGGED OUT STATE
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <a
              href="/auth"
              style={{
                padding: "8px 18px",
                background: "transparent",
                border: "1px solid rgba(99,140,220,0.2)",
                borderRadius: 8,
                color: "#8899b4",
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              Sign In
            </a>
            <a
              href="/auth"
              style={{
                padding: "8px 18px",
                background: "#4f9ef8",
                borderRadius: 8,
                color: "#fff",
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Start Free →
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
