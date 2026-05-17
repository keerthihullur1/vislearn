import React, { useEffect, useRef } from "react";
import Navbar from "../components/Navbar";

const SUBJECTS = [
  {
    icon: "🌳",
    name: "Data structure & Algorithms",
    count: "48 visualization",
    tag: "CORE CS",
    color: "#4f9ef8",
    link: "/sort/bubble",
  },
  {
    icon: "⚙️",
    name: "Operating Systems",
    count: "24 simulations",
    tag: "CORE CS",
    color: "#7b6ef8",
  },
  {
    icon: "🌐",
    name: "Computer Networks",
    count: "32 simulations",
    tag: "CORE CS",
    color: "#7b6ef8",
  },
  {
    icon: "🗄️",
    name: "DBMS",
    count: "20 visualizations",
    tag: "CORE CS",
    color: "#4f9ef8",
  },
  {
    icon: "🧠",
    name: "AI / Machine Learning",
    count: "36 models",
    tag: "HOT 🔥",
    color: "#4ff8b8",
  },
  {
    icon: "🐍",
    name: "Python Programming",
    count: "55 examples",
    tag: "BEGINNER",
    color: "#f87b4f",
  },
  {
    icon: "☕",
    name: "Java",
    count: "40 visualizations",
    tag: "POPULAR",
    color: "#f87b4f",
  },
  {
    icon: "⚡",
    name: "C++",
    count: "38 examples",
    tag: "SYSTEMS",
    color: "#4f9ef8",
  },
  {
    icon: "🌍",
    name: "Web Development",
    count: "60 demos",
    tag: "LIVE CODE",
    color: "#4ff8b8",
  },
  {
    icon: "📡",
    name: "Computer Organization",
    count: "18 circuit sims",
    tag: "HARDWARE",
    color: "#7b6ef8",
  },
  {
    icon: "〰️",
    name: "Signals & Systems",
    count: "26 waveform sims",
    tag: "ECE",
    color: "#f87b4f",
  },
  {
    icon: "🔢",
    name: "Mathematics",
    count: "44 graph tools",
    tag: "VISUAL",
    color: "#4ff8b8",
  },
];

const FEATURES = [
  {
    icon: "🎬",
    title: "Step-by-Step Animations",
    desc: "Watch algorithms execute one line at a time. Pause, rewind, replay at any speed. Code and animation perfectly synced.",
    color: "#4f9ef8",
  },
  {
    icon: "🤖",
    title: "AI Explanation Engine",
    desc: "An AI tutor narrates every step in plain English, gives real-world analogies, and answers your specific questions.",
    color: "#4ff8b8",
  },
  {
    icon: "🧪",
    title: "Interactive Simulations",
    desc: "Run real OS schedulers, simulate network routing, execute SQL queries live, and tweak parameters instantly.",
    color: "#7b6ef8",
  },
  {
    icon: "📚",
    title: "Story-Based Learning",
    desc: "Complex topics unfold as illustrated stories with real-world scenarios that make abstract concepts stick.",
    color: "#f87b4f",
  },
  {
    icon: "⚡",
    title: "Speed Control",
    desc: "Run animations from 0.25× to 4× speed. Slow down confusing parts, speed through what you know.",
    color: "#4f9ef8",
  },
  {
    icon: "🏆",
    title: "Quiz & Progress System",
    desc: "Interactive quizzes after every visualization. Track your progress across all subjects with a personal dashboard.",
    color: "#4ff8b8",
  },
];

function SortBars() {
  const bars = [
    { val: 38, color: "#8899b4" },
    { val: 71, color: "#8899b4" },
    { val: 62, color: "#f87b4f" },
    { val: 45, color: "#f87b4f" },
    { val: 90, color: "#8899b4" },
    { val: 23, color: "#8899b4" },
    { val: 55, color: "#4ff8b8" },
    { val: 10, color: "#4ff8b8" },
  ];
  const max = Math.max(...bars.map((b) => b.val));

  return (
    <div className="flex items-end gap-2 h-40 px-2">
      {bars.map((bar, i) => (
        <div key={i} className="flex-1 flex flex-col items-center justify-end">
          <span style={{ fontSize: 10, color: "#8899b4", marginBottom: 4 }}>
            {bar.val}
          </span>
          <div
            style={{
              height: `${(bar.val / max) * 130}px`,
              background: bar.color,
              borderRadius: "4px 4px 0 0",
              width: "100%",
              transition: "height 0.3s ease",
            }}
          />
        </div>
      ))}
    </div>
  );
}

function HomePage() {
  return (
    <div
      style={{
        background: "#060910",
        minHeight: "100vh",
        color: "#e8ecf4",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {/* BACKGROUND GRID */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(79,158,248,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(79,158,248,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ORBS */}
      <div
        style={{
          position: "fixed",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "rgba(79,158,248,0.07)",
          filter: "blur(80px)",
          top: -150,
          left: -100,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "fixed",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "rgba(123,110,248,0.06)",
          filter: "blur(80px)",
          top: 300,
          right: -150,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <Navbar />

      {/* HERO SECTION */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          padding: "160px 48px 100px",
          textAlign: "center",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        {/* BADGE */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 16px",
            borderRadius: 100,
            background: "rgba(79,158,248,0.08)",
            border: "1px solid rgba(79,158,248,0.2)",
            fontSize: 12,
            color: "#4f9ef8",
            marginBottom: 32,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            fontWeight: 500,
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#4ff8b8",
              animation: "pulse 2s infinite",
            }}
          />
          Visual Engineering Education — Now Building
        </div>

        {/* HEADING */}
        <h1
          style={{
            fontSize: "clamp(40px, 6vw, 76px)",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-2px",
            marginBottom: 24,
          }}
        >
          Engineering Concepts
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #4f9ef8, #7b6ef8, #4ff8b8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Come Alive
          </span>
        </h1>

        {/* SUBHEADING */}
        <p
          style={{
            fontSize: 18,
            color: "#8899b4",
            maxWidth: 540,
            margin: "0 auto 48px",
            lineHeight: 1.7,
            fontWeight: 300,
          }}
        >
          Stop reading walls of text. Watch algorithms dance, simulations
          breathe, and code explain itself — with AI-powered visual learning for
          engineering students.
        </p>

        {/* CTA BUTTONS */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 16,
            flexWrap: "wrap",
            marginBottom: 80,
          }}
        >
          <button
            style={{
              padding: "14px 30px",
              background: "#4f9ef8",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              fontSize: 16,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Start Visualizing →
          </button>
          <button
            style={{
              padding: "14px 30px",
              background: "transparent",
              color: "#8899b4",
              border: "1px solid rgba(99,140,220,0.3)",
              borderRadius: 10,
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            ▶ Watch Demo
          </button>
        </div>

        {/* STATS */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 60,
            flexWrap: "wrap",
            marginBottom: 80,
          }}
        >
          {[
            ["200+", "Visual Concepts"],
            ["18+", "Subjects"],
            ["50+", "Simulations"],
            ["100%", "Free"],
          ].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: "#e8ecf4",
                  letterSpacing: "-1px",
                }}
              >
                <span style={{ color: "#4f9ef8" }}>{num}</span>
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "#4d6080",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginTop: 4,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* DEMO WINDOW */}
        <div
          style={{
            maxWidth: 860,
            margin: "0 auto",
            borderRadius: 16,
            overflow: "hidden",
            border: "1px solid rgba(99,140,220,0.2)",
            background: "#0c1018",
            boxShadow: "0 40px 80px rgba(0,0,0,0.5)",
          }}
        >
          {/* Window Bar */}
          <div
            style={{
              background: "#141c2a",
              padding: "12px 20px",
              display: "flex",
              alignItems: "center",
              gap: 8,
              borderBottom: "1px solid rgba(99,140,220,0.12)",
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#ff5f57",
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#febc2e",
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#28c840",
              }}
            />
            <span
              style={{
                marginLeft: 12,
                fontSize: 12,
                color: "#4d6080",
                fontFamily: "monospace",
              }}
            >
              vislearn.dev — Bubble Sort Visualization
            </span>
          </div>

          {/* Content */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            {/* Visualizer */}
            <div
              style={{
                padding: 24,
                borderRight: "1px solid rgba(99,140,220,0.12)",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: "#4d6080",
                  fontFamily: "monospace",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 16,
                }}
              >
                ▶ SORTING — STEP 3 / 8
              </div>
              <SortBars />
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  fontSize: 11,
                  fontFamily: "monospace",
                  marginTop: 16,
                }}
              >
                <span style={{ color: "#4ff8b8" }}>● Sorted</span>
                <span style={{ color: "#4f9ef8" }}>● Active</span>
                <span style={{ color: "#f87b4f" }}>● Comparing</span>
              </div>
            </div>

            {/* Code Panel */}
            <div
              style={{
                padding: 20,
                fontFamily: "monospace",
                fontSize: 12.5,
                lineHeight: 1.7,
                textAlign: "left",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  color: "#4d6080",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: 16,
                }}
              >
                Python · Bubble Sort
              </div>
              {[
                {
                  num: 1,
                  code: (
                    <>
                      <span style={{ color: "#c586c0" }}>def</span>{" "}
                      <span style={{ color: "#dcdcaa" }}>bubble_sort</span>(
                      <span style={{ color: "#9cdcfe" }}>arr</span>):
                    </>
                  ),
                  hi: false,
                },
                {
                  num: 2,
                  code: (
                    <>
                      &nbsp;&nbsp;<span style={{ color: "#9cdcfe" }}>n</span> ={" "}
                      <span style={{ color: "#dcdcaa" }}>len</span>(
                      <span style={{ color: "#9cdcfe" }}>arr</span>)
                    </>
                  ),
                  hi: false,
                },
                {
                  num: 3,
                  code: (
                    <>
                      &nbsp;&nbsp;<span style={{ color: "#c586c0" }}>for</span>{" "}
                      <span style={{ color: "#9cdcfe" }}>i</span>{" "}
                      <span style={{ color: "#c586c0" }}>in</span>{" "}
                      <span style={{ color: "#dcdcaa" }}>range</span>(
                      <span style={{ color: "#9cdcfe" }}>n</span>):
                    </>
                  ),
                  hi: false,
                },
                {
                  num: 4,
                  code: (
                    <>
                      &nbsp;&nbsp;&nbsp;&nbsp;
                      <span style={{ color: "#c586c0" }}>for</span>{" "}
                      <span style={{ color: "#9cdcfe" }}>j</span>{" "}
                      <span style={{ color: "#c586c0" }}>in</span>{" "}
                      <span style={{ color: "#dcdcaa" }}>range</span>(
                      <span style={{ color: "#b5cea8" }}>0</span>,{" "}
                      <span style={{ color: "#9cdcfe" }}>n</span>-
                      <span style={{ color: "#9cdcfe" }}>i</span>-
                      <span style={{ color: "#b5cea8" }}>1</span>):
                    </>
                  ),
                  hi: true,
                },
                {
                  num: 5,
                  code: (
                    <>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                      <span style={{ color: "#c586c0" }}>if</span>{" "}
                      <span style={{ color: "#9cdcfe" }}>arr</span>[
                      <span style={{ color: "#9cdcfe" }}>j</span>] &gt;{" "}
                      <span style={{ color: "#9cdcfe" }}>arr</span>[
                      <span style={{ color: "#9cdcfe" }}>j</span>+
                      <span style={{ color: "#b5cea8" }}>1</span>]:
                    </>
                  ),
                  hi: true,
                },
                {
                  num: 6,
                  code: (
                    <>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                      <span style={{ color: "#9cdcfe" }}>arr</span>[
                      <span style={{ color: "#9cdcfe" }}>j</span>],{" "}
                      <span style={{ color: "#9cdcfe" }}>arr</span>[
                      <span style={{ color: "#9cdcfe" }}>j</span>+
                      <span style={{ color: "#b5cea8" }}>1</span>] ={" "}
                      <span style={{ color: "#9cdcfe" }}>arr</span>[
                      <span style={{ color: "#9cdcfe" }}>j</span>+
                      <span style={{ color: "#b5cea8" }}>1</span>],{" "}
                      <span style={{ color: "#9cdcfe" }}>arr</span>[
                      <span style={{ color: "#9cdcfe" }}>j</span>]
                    </>
                  ),
                  hi: false,
                },
                {
                  num: 7,
                  code: (
                    <>
                      &nbsp;&nbsp;
                      <span style={{ color: "#c586c0" }}>return</span>{" "}
                      <span style={{ color: "#9cdcfe" }}>arr</span>
                    </>
                  ),
                  hi: false,
                },
              ].map((line) => (
                <div
                  key={line.num}
                  style={{
                    display: "flex",
                    gap: 12,
                    padding: "2px 0",
                    background: line.hi
                      ? "rgba(79,158,248,0.08)"
                      : "transparent",
                    borderLeft: line.hi
                      ? "2px solid #4f9ef8"
                      : "2px solid transparent",
                    paddingLeft: line.hi ? 8 : 10,
                  }}
                >
                  <span style={{ color: "#4d6080", minWidth: 16 }}>
                    {line.num}
                  </span>
                  <span>{line.code}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Explanation */}
          <div
            style={{
              padding: "14px 24px",
              background: "rgba(79,158,248,0.04)",
              borderTop: "1px solid rgba(99,140,220,0.12)",
              display: "flex",
              alignItems: "center",
              gap: 12,
              textAlign: "left",
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #7b6ef8, #4f9ef8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                flexShrink: 0,
              }}
            >
              🤖
            </div>
            <div style={{ fontSize: 13, color: "#8899b4", lineHeight: 1.5 }}>
              <strong style={{ color: "#4f9ef8" }}>VisLearn AI:</strong> We're
              comparing index 2 (value: 62) with index 3 (value: 45). Since 62
              &gt; 45, we swap them — like bubbles, larger values float right
              with each pass.
            </div>
          </div>
        </div>
      </section>

      {/* SUBJECTS SECTION */}
      <section
        id="subjects"
        style={{
          position: "relative",
          zIndex: 1,
          padding: "80px 48px",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: "#4f9ef8",
            fontFamily: "monospace",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          // 18+ SUBJECTS
        </div>
        <h2
          style={{
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 800,
            letterSpacing: "-1.5px",
            marginBottom: 16,
          }}
        >
          Every Engineering Subject,
          <br />
          Visualized
        </h2>
        <p
          style={{
            fontSize: 17,
            color: "#8899b4",
            marginBottom: 48,
            fontWeight: 300,
          }}
        >
          From fundamentals to advanced topics — every concept has an animation.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: 2,
            borderRadius: 16,
            overflow: "hidden",
            border: "1px solid rgba(99,140,220,0.12)",
          }}
        >
          {SUBJECTS.map((subject) => (
            <div
              key={subject.name}
              style={{
                background: "#0c1018",
                padding: "24px 20px",
                cursor: "pointer",
                borderRight: "1px solid rgba(99,140,220,0.08)",
                borderBottom: "1px solid rgba(99,140,220,0.08)",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#141c2a")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#0c1018")
              }
              onClick={() =>
                subject.link && (window.location.href = subject.link)
              }
            >
              <div style={{ fontSize: 28, marginBottom: 12 }}>
                {subject.icon}
              </div>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 14,
                  marginBottom: 6,
                  color: "#e8ecf4",
                }}
              >
                {subject.name}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "#4d6080",
                  fontFamily: "monospace",
                }}
              >
                {subject.count}
              </div>
              <div
                style={{
                  marginTop: 10,
                  display: "inline-block",
                  padding: "3px 8px",
                  borderRadius: 4,
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  background: `${subject.color}15`,
                  color: subject.color,
                  border: `1px solid ${subject.color}30`,
                }}
              >
                {subject.tag}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        id="features"
        style={{
          position: "relative",
          zIndex: 1,
          padding: "80px 48px",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: "#4f9ef8",
            fontFamily: "monospace",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          // PLATFORM FEATURES
        </div>
        <h2
          style={{
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 800,
            letterSpacing: "-1.5px",
            marginBottom: 16,
          }}
        >
          Built for the Way
          <br />
          Engineers Actually Learn
        </h2>
        <p
          style={{
            fontSize: 17,
            color: "#8899b4",
            marginBottom: 48,
            fontWeight: 300,
          }}
        >
          Every feature exists because passive reading does not work.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 2,
            borderRadius: 16,
            overflow: "hidden",
            background: "rgba(99,140,220,0.08)",
          }}
        >
          {FEATURES.map((f) => (
            <div
              key={f.title}
              style={{
                background: "#0c1018",
                padding: "36px 28px",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#141c2a")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#0c1018")
              }
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: `${f.color}18`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  marginBottom: 20,
                }}
              >
                {f.icon}
              </div>
              <div
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  marginBottom: 10,
                  color: "#e8ecf4",
                }}
              >
                {f.title}
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: "#8899b4",
                  lineHeight: 1.65,
                  fontWeight: 300,
                }}
              >
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          padding: "80px 48px 160px",
          textAlign: "center",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(79,158,248,0.06), rgba(123,110,248,0.06))",
            border: "1px solid rgba(79,158,248,0.15)",
            borderRadius: 24,
            padding: "80px 48px",
            maxWidth: 800,
            margin: "0 auto",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 800,
              letterSpacing: "-1.5px",
              marginBottom: 20,
            }}
          >
            Ready to Build Phase 2?
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #4f9ef8, #7b6ef8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              The Sorting Visualizer awaits.
            </span>
          </h2>
          <p
            style={{
              fontSize: 17,
              color: "#8899b4",
              marginBottom: 40,
              fontWeight: 300,
            }}
          >
            Phase 1 is complete. Next we build the interactive sorting algorithm
            visualizer.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
            <button
              style={{
                padding: "14px 30px",
                background: "#4f9ef8",
                color: "#fff",
                border: "none",
                borderRadius: 10,
                fontSize: 16,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Get Phase 2 Code →
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          position: "relative",
          zIndex: 1,
          borderTop: "1px solid rgba(99,140,220,0.12)",
          padding: "32px 48px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 13,
          color: "#4d6080",
        }}
      >
        <span>⚡ VisLearn — Phase 1 Complete</span>
        <div style={{ display: "flex", gap: 24 }}>
          {["GitHub", "Discord", "Twitter"].map((l) => (
            <a
              key={l}
              href="#"
              style={{ color: "#4d6080", textDecoration: "none" }}
            >
              {l}
            </a>
          ))}
        </div>
      </footer>

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }
        @media (max-width: 768px) {
          section { padding-left: 24px !important; padding-right: 24px !important; }
        }
      `}</style>
    </div>
  );
}

export default HomePage;
