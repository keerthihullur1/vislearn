import React, { useState, useEffect, useRef } from "react";
import AiTutor from "../components/AiTutor";
import {
  generateBubbleSortSteps,
  DEFAULT_ARRAY,
  BUBBLE_SORT_CODE,
} from "../visualizers/sorting/BubbleSort";

// Color for each bar based on its state
function getBarColor(index, comparing, swapped, sorted) {
  if (sorted.includes(index)) return "#4ff8b8"; // green = sorted
  if (swapped.includes(index)) return "#f87b4f"; // orange = being swapped
  if (comparing.includes(index)) return "#4f9ef8"; // blue = being compared
  return "#1a2a4a"; // dark = unsorted
}

function SorterPage() {
  const [steps] = useState(() => generateBubbleSortSteps(DEFAULT_ARRAY));
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(2);

  const intervalRef = useRef(null);

  const step = steps[currentStep];
  const totalSteps = steps.length;
  const maxVal = Math.max(...step.array);

  // AUTO PLAY
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= totalSteps - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1000 / speed);
    }

    return () => clearInterval(intervalRef.current);
  }, [isPlaying, speed, totalSteps]);

  // CONTROLS
  function handlePlay() {
    setIsPlaying((p) => !p);
  }

  function handleRestart() {
    setIsPlaying(false);
    setCurrentStep(0);
  }

  function handleStepForward() {
    setIsPlaying(false);
    setCurrentStep((p) => Math.min(p + 1, totalSteps - 1));
  }

  function handleStepBack() {
    setIsPlaying(false);
    setCurrentStep((p) => Math.max(p - 1, 0));
  }

  return (
    <div
      style={{
        background: "#060910",
        minHeight: "100vh",
        color: "#e8ecf4",
        fontFamily: "system-ui, sans-serif",
        padding: 0,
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
            "linear-gradient(rgba(79,158,248,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(79,158,248,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* TOP BAR */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          background: "rgba(6,9,16,0.9)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(99,140,220,0.12)",
          padding: "0 32px",
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button
            onClick={() => window.history.back()}
            style={{
              background: "transparent",
              border: "1px solid rgba(99,140,220,0.2)",
              color: "#8899b4",
              padding: "6px 14px",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            ← Back
          </button>

          <span
            style={{
              color: "#e8ecf4",
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            Bubble Sort
          </span>

          <span
            style={{
              background: "rgba(79,158,248,0.1)",
              border: "1px solid rgba(79,158,248,0.2)",
              color: "#4f9ef8",
              padding: "3px 10px",
              borderRadius: 4,
              fontSize: 11,
              fontFamily: "monospace",
            }}
          >
            Step {currentStep + 1} / {totalSteps}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#4ff8b8",
              animation: "pulse 2s infinite",
            }}
          />

          <span style={{ fontSize: 13, color: "#4d6080" }}>
            Live Visualization
          </span>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1100,
          margin: "0 auto",
          padding: "32px 24px",
          display: "grid",
          gridTemplateColumns: "1fr 380px",
          gap: 24,
        }}
      >
        {/* LEFT SIDE */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* VISUALIZER */}
          <div
            style={{
              background: "#0c1018",
              border: "1px solid rgba(99,140,220,0.15)",
              borderRadius: 16,
              padding: 32,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "#4d6080",
                fontFamily: "monospace",
                letterSpacing: "0.1em",
                marginBottom: 24,
              }}
            >
              ARRAY VISUALIZATION
            </div>

            {/* BARS */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 8,
                height: 240,
                padding: "0 8px",
              }}
            >
              {step.array.map((val, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    height: "100%",
                  }}
                >
                  {/* VALUE */}
                  <span
                    style={{
                      fontSize: 11,
                      color: "#8899b4",
                      marginBottom: 6,
                      fontFamily: "monospace",
                      fontWeight: 600,
                    }}
                  >
                    {val}
                  </span>

                  {/* BAR */}
                  <div
                    style={{
                      width: "100%",
                      height: `${(val / maxVal) * 200}px`,
                      background: getBarColor(
                        i,
                        step.comparing,
                        step.swapped,
                        step.sorted,
                      ),
                      borderRadius: "6px 6px 0 0",
                      transition: "height 0.25s ease, background 0.2s ease",
                      position: "relative",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        bottom: 4,
                        left: "50%",
                        transform: "translateX(-50%)",
                        fontSize: 10,
                        color: "rgba(255,255,255,0.4)",
                        fontFamily: "monospace",
                      }}
                    >
                      [{i}]
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* LEGEND */}
            <div
              style={{
                display: "flex",
                gap: 20,
                marginTop: 20,
                flexWrap: "wrap",
              }}
            >
              {[
                { color: "#4f9ef8", label: "Comparing" },
                { color: "#f87b4f", label: "Swapping" },
                { color: "#4ff8b8", label: "Sorted" },
                { color: "#1a2a4a", label: "Unsorted" },
              ].map(({ color, label }) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 3,
                      background: color,
                    }}
                  />

                  <span style={{ fontSize: 12, color: "#4d6080" }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* PROGRESS */}
          <div
            style={{
              background: "#0c1018",
              border: "1px solid rgba(99,140,220,0.15)",
              borderRadius: 12,
              padding: "16px 24px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 8,
                fontSize: 12,
                color: "#4d6080",
              }}
            >
              <span>Progress</span>

              <span>
                {Math.round((currentStep / (totalSteps - 1)) * 100)}% complete
              </span>
            </div>

            <div
              style={{
                background: "#141c2a",
                borderRadius: 4,
                height: 6,
              }}
            >
              <div
                style={{
                  background: "linear-gradient(90deg, #4f9ef8, #7b6ef8)",
                  borderRadius: 4,
                  height: "100%",
                  width: `${(currentStep / (totalSteps - 1)) * 100}%`,
                  transition: "width 0.3s ease",
                }}
              />
            </div>
          </div>

          {/* CONTROLS */}
          <div
            style={{
              background: "#0c1018",
              border: "1px solid rgba(99,140,220,0.15)",
              borderRadius: 12,
              padding: "16px 24px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            {[
              { label: "↺", action: handleRestart },
              { label: "⏮", action: handleStepBack },
              {
                label: isPlaying ? "⏸" : "▶",
                action: handlePlay,
                primary: true,
              },
              { label: "⏭", action: handleStepForward },
            ].map((btn) => (
              <button
                key={btn.label}
                onClick={btn.action}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  border: "none",
                  cursor: "pointer",
                  fontSize: 16,
                  background: btn.primary ? "#4f9ef8" : "#141c2a",
                  color: btn.primary ? "#fff" : "#8899b4",
                }}
              >
                {btn.label}
              </button>
            ))}

            {/* SPEED */}
            <div
              style={{
                marginLeft: "auto",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  color: "#4d6080",
                  fontFamily: "monospace",
                }}
              >
                Speed:
              </span>

              <input
                type="range"
                min="1"
                max="5"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                style={{
                  width: 80,
                  accentColor: "#4f9ef8",
                }}
              />

              <span
                style={{
                  fontSize: 12,
                  color: "#4f9ef8",
                  fontFamily: "monospace",
                }}
              >
                {speed}×
              </span>
            </div>
          </div>

          {/* AI TUTOR */}
          <div style={{ height: 420 }}>
            <AiTutor
              topic="Bubble Sort Algorithm"
              currentStep={`Step ${currentStep + 1} of ${
                steps.length
              } — ${step.explanation}`}
            />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* CODE PANEL */}
          <div
            style={{
              background: "#0c1018",
              border: "1px solid rgba(99,140,220,0.15)",
              borderRadius: 16,
              padding: 24,
              fontFamily: "monospace",
              fontSize: 13,
              lineHeight: 1.8,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 20,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  color: "#4d6080",
                  textTransform: "uppercase",
                }}
              >
                Python · Bubble Sort
              </span>

              <span
                style={{
                  background: "rgba(79,158,248,0.1)",
                  color: "#4f9ef8",
                  fontSize: 10,
                  padding: "2px 8px",
                  borderRadius: 4,
                }}
              >
                Line {step.codeLine}
              </span>
            </div>

            {BUBBLE_SORT_CODE.map((line) => (
              <div
                key={line.num}
                style={{
                  display: "flex",
                  gap: 14,
                  padding: "3px 8px",
                  borderRadius: 4,
                  background:
                    step.codeLine === line.num
                      ? "rgba(79,158,248,0.1)"
                      : "transparent",
                }}
              >
                <span style={{ color: "#4d6080", minWidth: 16 }}>
                  {line.num}
                </span>

                <span
                  style={{
                    color: step.codeLine === line.num ? "#e8ecf4" : "#6a7f99",
                  }}
                >
                  {line.code}
                </span>
              </div>
            ))}
          </div>

          {/* ARRAY STATE */}
          <div
            style={{
              background: "#0c1018",
              border: "1px solid rgba(99,140,220,0.15)",
              borderRadius: 12,
              padding: 20,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "#4d6080",
                fontFamily: "monospace",
                marginBottom: 12,
              }}
            >
              CURRENT ARRAY
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {step.array.map((val, i) => (
                <div
                  key={i}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 8,
                    background: getBarColor(
                      i,
                      step.comparing,
                      step.swapped,
                      step.sorted,
                    ),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontWeight: 700,
                  }}
                >
                  {val}
                </div>
              ))}
            </div>
          </div>

          {/* COMPLEXITY */}
          <div
            style={{
              background: "#0c1018",
              border: "1px solid rgba(99,140,220,0.15)",
              borderRadius: 12,
              padding: 20,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "#4d6080",
                fontFamily: "monospace",
                marginBottom: 16,
              }}
            >
              COMPLEXITY
            </div>

            {[
              { label: "Best Case", value: "O(n)", color: "#4ff8b8" },
              { label: "Average Case", value: "O(n²)", color: "#f87b4f" },
              { label: "Worst Case", value: "O(n²)", color: "#ff5f57" },
              { label: "Space", value: "O(1)", color: "#4f9ef8" },
            ].map(({ label, value, color }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "8px 0",
                }}
              >
                <span style={{ color: "#8899b4" }}>{label}</span>

                <span
                  style={{
                    color,
                    fontWeight: 700,
                    fontFamily: "monospace",
                  }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%,100% {
            opacity:1;
            transform:scale(1);
          }
          50% {
            opacity:0.5;
            transform:scale(0.8);
          }
        }

        * {
          box-sizing: border-box;
        }
      `}</style>
    </div>
  );
}

export default SorterPage;
