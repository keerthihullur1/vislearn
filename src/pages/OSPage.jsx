import React, { useState, useEffect, useRef } from "react";
import AiTutor from "../components/AiTutor";

import {
  fcfs,
  sjf,
  roundRobin,
  DEFAULT_PROCESSES,
  ALGO_INFO,
} from "../visualizers/os/SchedulerLogic";

const C = {
  bg: "#060910",
  panel: "#0c1018",
  surface: "#141c2a",
  border: "rgba(99,140,220,0.15)",
  text: "#e8ecf4",
  muted: "#8899b4",
  dim: "#4d6080",
};

function OSPage() {
  const [processes, setProcesses] = useState(DEFAULT_PROCESSES);
  const [algo, setAlgo] = useState("FCFS");
  const [quantum, setQuantum] = useState(2);

  const [result, setResult] = useState(null);

  const [animStep, setAnimStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(2);

  const intervalRef = useRef(null);

  // RUN ALGORITHM
  useEffect(() => {
    runAlgorithm();
  }, [algo, processes, quantum]);

  // PLAYBACK
  useEffect(() => {
    if (isPlaying && result) {
      intervalRef.current = setInterval(() => {
        setAnimStep((prev) => {
          if (prev >= result.gantt.length - 1) {
            setIsPlaying(false);
            return prev;
          }

          return prev + 1;
        });
      }, 800 / speed);
    }

    return () => clearInterval(intervalRef.current);
  }, [isPlaying, speed, result]);

  function runAlgorithm() {
    setAnimStep(0);
    setIsPlaying(false);

    let r;

    if (algo === "FCFS") {
      r = fcfs(processes);
    } else if (algo === "SJF") {
      r = sjf(processes);
    } else {
      r = roundRobin(processes, quantum);
    }

    setResult(r);
  }

  function handlePlay() {
    setIsPlaying((p) => !p);
  }

  function handleRestart() {
    setIsPlaying(false);
    setAnimStep(0);
  }

  // UPDATE PROCESS
  function updateProcess(index, field, value) {
    const updated = [...processes];

    updated[index] = {
      ...updated[index],
      [field]: Number(value),
    };

    setProcesses(updated);
  }

  const info = ALGO_INFO[algo];

  const totalTime = result ? result.gantt[result.gantt.length - 1]?.end : 0;

  // AI MESSAGE
  function getAIMessage() {
    if (!result || !result.gantt[animStep]) {
      return info.analogy;
    }

    const slot = result.gantt[animStep];

    if (slot.pid === "IDLE") {
      return `CPU is idle from time ${slot.start} to ${slot.end}. No process has arrived yet.`;
    }

    const proc = result.result.find((p) => p.pid === slot.pid);

    if (algo === "FCFS") {
      return `${slot.pid} runs from ${slot.start} to ${slot.end}. It arrived at ${proc?.arrival} and executes completely without interruption.`;
    }

    if (algo === "SJF") {
      return `${slot.pid} was selected because it had the shortest burst time among all available processes.`;
    }

    return `${slot.pid} receives CPU time from ${slot.start} to ${slot.end} with quantum ${quantum}.`;
  }

  return (
    <div
      style={{
        background: C.bg,
        minHeight: "100vh",
        color: C.text,
        fontFamily: "system-ui, sans-serif",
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
          borderBottom: `1px solid ${C.border}`,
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
              border: `1px solid rgba(99,140,220,0.2)`,
              color: C.muted,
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
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            CPU Scheduling Simulator
          </span>

          <span
            style={{
              background: "rgba(79,248,184,0.1)",
              border: "1px solid rgba(79,248,184,0.2)",
              color: "#4ff8b8",
              padding: "3px 10px",
              borderRadius: 4,
              fontSize: 11,
              fontFamily: "monospace",
            }}
          >
            OS Phase 4
          </span>
        </div>

        <span
          style={{
            fontSize: 13,
            color: C.dim,
            fontFamily: "monospace",
          }}
        >
          Operating Systems
        </span>
      </div>

      {/* MAIN */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1100,
          margin: "0 auto",
          padding: 24,
          display: "grid",
          gridTemplateColumns: "1fr 300px",
          gap: 20,
        }}
      >
        {/* LEFT */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* ALGORITHM */}
          <div
            style={{
              background: C.panel,
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              padding: 24,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: C.dim,
                fontFamily: "monospace",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Select Algorithm
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["FCFS", "SJF", "RR"].map((a) => (
                <button
                  key={a}
                  onClick={() => {
                    setAlgo(a);
                    handleRestart();
                  }}
                  style={{
                    padding: "10px 20px",
                    borderRadius: 10,
                    border: "none",
                    cursor: "pointer",
                    background: algo === a ? "#4f9ef8" : C.surface,
                    color: algo === a ? "#fff" : C.muted,
                    fontWeight: 700,
                  }}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          {/* GANTT CHART */}
          <div
            style={{
              background: C.panel,
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              padding: 24,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: C.dim,
                fontFamily: "monospace",
                marginBottom: 20,
              }}
            >
              Gantt Chart
            </div>

            <div
              style={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
              }}
            >
              {result?.gantt.map((slot, i) => {
                const duration = slot.end - slot.start;

                return (
                  <div
                    key={i}
                    style={{
                      flex: duration,
                      minWidth: duration * 28,
                    }}
                  >
                    <div
                      style={{
                        background:
                          slot.pid === "IDLE" ? C.surface : slot.color,
                        borderRadius: 6,
                        color: "#fff",
                        fontWeight: 700,
                        padding: "10px 4px",
                        textAlign: "center",
                        fontFamily: "monospace",
                      }}
                    >
                      {slot.pid}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 10,
                        marginTop: 4,
                        color: C.dim,
                      }}
                    >
                      <span>{slot.start}</span>
                      <span>{slot.end}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CONTROLS */}
          <div
            style={{
              background: C.panel,
              border: `1px solid ${C.border}`,
              borderRadius: 12,
              padding: "16px 24px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <button
              onClick={handleRestart}
              style={{
                width: 40,
                height: 40,
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                background: C.surface,
                color: C.muted,
              }}
            >
              ↺
            </button>

            <button
              onClick={handlePlay}
              style={{
                width: 40,
                height: 40,
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                background: "#4f9ef8",
                color: "#fff",
              }}
            >
              {isPlaying ? "⏸" : "▶"}
            </button>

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
                  color: C.dim,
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
              />
            </div>
          </div>

          {/* AI TUTOR REPLACEMENT */}
          <div style={{ height: 420 }}>
            <AiTutor
              topic={`CPU Scheduling — ${algo}`}
              currentStep={getAIMessage()}
            />
          </div>

          {/* RESULTS */}
          {result && (
            <div
              style={{
                background: C.panel,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                padding: 24,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: C.dim,
                  fontFamily: "monospace",
                  marginBottom: 16,
                }}
              >
                Results Table
              </div>

              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: 13,
                }}
              >
                <thead>
                  <tr>
                    {["Process", "Arrival", "Burst", "Completion"].map((h) => (
                      <th
                        key={h}
                        style={{
                          textAlign: "left",
                          padding: "8px 12px",
                          color: C.dim,
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {result.result.map((p) => (
                    <tr key={p.pid}>
                      <td style={{ padding: "10px 12px" }}>{p.pid}</td>

                      <td style={{ padding: "10px 12px" }}>{p.arrival}</td>

                      <td style={{ padding: "10px 12px" }}>{p.burst}</td>

                      <td style={{ padding: "10px 12px" }}>
                        {p.completionTime}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* RIGHT */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* PROCESS TABLE */}
          <div
            style={{
              background: C.panel,
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              padding: 24,
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: C.dim,
                fontFamily: "monospace",
                marginBottom: 16,
              }}
            >
              Processes
            </div>

            {processes.map((p, i) => (
              <div
                key={p.pid}
                style={{
                  display: "flex",
                  gap: 10,
                  marginBottom: 10,
                  alignItems: "center",
                }}
              >
                <span style={{ width: 40 }}>{p.pid}</span>

                <input
                  type="number"
                  value={p.arrival}
                  onChange={(e) => updateProcess(i, "arrival", e.target.value)}
                  style={{
                    width: 60,
                    padding: 6,
                    background: C.surface,
                    border: `1px solid ${C.border}`,
                    color: C.text,
                  }}
                />

                <input
                  type="number"
                  value={p.burst}
                  onChange={(e) => updateProcess(i, "burst", e.target.value)}
                  style={{
                    width: 60,
                    padding: 6,
                    background: C.surface,
                    border: `1px solid ${C.border}`,
                    color: C.text,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OSPage;
