import React, { useState } from "react";
import AiTutor from "../components/AiTutor";
import {
  insertNode,
  searchNode,
  deleteNode,
  calculatePositions,
  buildInitialTree,
} from "../visualizers/trees/BSTLogic";

// Deep clone tree so React detects state change
function cloneTree(node) {
  if (!node) return null;

  return {
    val: node.val,
    left: cloneTree(node.left),
    right: cloneTree(node.right),
  };
}

// COLORS
const C = {
  bg: "#060910",
  panel: "#0c1018",
  border: "rgba(99,140,220,0.15)",
  node: "#1a2a4a",
  nodeBorder: "#2a3a6a",
  nodeText: "#e8ecf4",
  highlight: "#4f9ef8",
  found: "#4ff8b8",
  notFound: "#f87b4f",
  line: "rgba(99,140,220,0.3)",
};

function BSTPage() {
  const [root, setRoot] = useState(() => buildInitialTree());

  const [inputVal, setInputVal] = useState("");
  const [searchVal, setSearchVal] = useState("");

  const [highlightPath, setHighlightPath] = useState([]);
  const [highlightColor, setHighlightColor] = useState(C.highlight);

  const [message, setMessage] = useState(
    "Welcome! This is a Binary Search Tree. Left child is always smaller, right child is always larger.",
  );

  const [action, setAction] = useState("idle");

  const positions = calculatePositions(root);
  const nodeList = Object.values(positions);

  // BUILD EDGES
  const edges = [];

  nodeList.forEach(({ x, y, node }) => {
    if (node.left && positions[node.left.val]) {
      edges.push({
        x1: x,
        y1: y,
        x2: positions[node.left.val].x,
        y2: positions[node.left.val].y,
      });
    }

    if (node.right && positions[node.right.val]) {
      edges.push({
        x1: x,
        y1: y,
        x2: positions[node.right.val].x,
        y2: positions[node.right.val].y,
      });
    }
  });

  // INSERT
  function handleInsert() {
    const val = parseInt(inputVal);

    if (isNaN(val)) {
      setMessage("Please enter a valid number to insert.");
      return;
    }

    if (positions[val]) {
      setMessage(`Value ${val} already exists in the tree.`);
      return;
    }

    const newRoot = insertNode(cloneTree(root), val);

    setRoot(newRoot);
    setHighlightPath([val]);
    setHighlightColor(C.found);

    setMessage(
      `Inserted ${val} into the tree. We compared values and moved left if smaller or right if larger.`,
    );

    setInputVal("");
    setAction("insert");

    setTimeout(() => {
      setHighlightPath([]);
      setAction("idle");
    }, 2000);
  }

  // SEARCH
  function handleSearch() {
    const val = parseInt(searchVal);

    if (isNaN(val)) {
      setMessage("Please enter a valid number to search.");
      return;
    }

    const { found, path } = searchNode(root, val);

    setHighlightPath(path);
    setHighlightColor(found ? C.found : C.notFound);

    setAction("search");

    if (found) {
      setMessage(
        `Found ${val}! Search path: ${path.join(
          " → ",
        )}. We compared values at each node.`,
      );
    } else {
      setMessage(
        `${val} not found. Search path: ${path.join(
          " → ",
        )}. The value does not exist in the tree.`,
      );
    }

    setSearchVal("");

    setTimeout(() => {
      setHighlightPath([]);
      setAction("idle");
    }, 3000);
  }

  // DELETE
  function handleDelete() {
    const val = parseInt(inputVal);

    if (isNaN(val)) {
      setMessage("Please enter a valid number to delete.");
      return;
    }

    if (!positions[val]) {
      setMessage(`Value ${val} does not exist in the tree.`);
      return;
    }

    setHighlightPath([val]);
    setHighlightColor(C.notFound);

    setMessage(`Deleting ${val} from the tree...`);

    setTimeout(() => {
      const newRoot = deleteNode(cloneTree(root), val);

      setRoot(newRoot);
      setHighlightPath([]);

      setMessage(
        `Deleted ${val}. If the node had two children, it was replaced with the smallest value from the right subtree.`,
      );

      setInputVal("");
      setAction("idle");
    }, 800);
  }

  // NODE COLOR
  function getNodeColor(val) {
    if (highlightPath.includes(val)) {
      return highlightColor;
    }

    return C.node;
  }

  // SVG HEIGHT
  const maxY =
    nodeList.length > 0 ? Math.max(...nodeList.map((n) => n.y)) + 60 : 300;

  return (
    <div
      style={{
        background: C.bg,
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
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            Binary Search Tree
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
            {nodeList.length} nodes
          </span>
        </div>

        <span
          style={{
            fontSize: 13,
            color: "#4d6080",
            fontFamily: "monospace",
          }}
        >
          Phase 3 — Tree Visualizer
        </span>
      </div>

      {/* MAIN LAYOUT */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1100,
          margin: "0 auto",
          padding: 24,
          display: "grid",
          gridTemplateColumns: "1fr 320px",
          gap: 20,
        }}
      >
        {/* LEFT SIDE */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* TREE VISUALIZATION */}
          <div
            style={{
              background: C.panel,
              border: `1px solid ${C.border}`,
              borderRadius: 16,
              padding: 16,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: "#4d6080",
                fontFamily: "monospace",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: 8,
              }}
            >
              TREE VISUALIZATION
            </div>

            <svg
              width="100%"
              height={Math.max(maxY, 300)}
              viewBox={`0 0 700 ${Math.max(maxY, 300)}`}
              style={{ display: "block" }}
            >
              {/* EDGES */}
              {edges.map((e, i) => (
                <line
                  key={i}
                  x1={e.x1}
                  y1={e.y1}
                  x2={e.x2}
                  y2={e.y2}
                  stroke={C.line}
                  strokeWidth={2}
                />
              ))}

              {/* NODES */}
              {nodeList.map(({ x, y, node }) => {
                const isHighlighted = highlightPath.includes(node.val);
                const nodeColor = getNodeColor(node.val);

                return (
                  <g key={node.val}>
                    {/* GLOW */}
                    {isHighlighted && (
                      <circle
                        cx={x}
                        cy={y}
                        r={28}
                        fill={nodeColor}
                        opacity={0.2}
                      />
                    )}

                    {/* NODE */}
                    <circle
                      cx={x}
                      cy={y}
                      r={22}
                      fill={nodeColor}
                      stroke={isHighlighted ? nodeColor : C.nodeBorder}
                      strokeWidth={isHighlighted ? 2 : 1}
                    />

                    {/* TEXT */}
                    <text
                      x={x}
                      y={y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#fff"
                      fontSize={13}
                      fontWeight={700}
                      fontFamily="monospace"
                    >
                      {node.val}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* AI TUTOR */}
          <div style={{ height: 420 }}>
            <AiTutor topic="Binary Search Tree" currentStep={message} />
          </div>

          {/* MESSAGE PANEL */}
          <div
            style={{
              background: "rgba(79,158,248,0.04)",
              border: "1px solid rgba(79,158,248,0.15)",
              borderRadius: 12,
              padding: "16px 20px",
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: "linear-gradient(135deg,#7b6ef8,#4f9ef8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                flexShrink: 0,
              }}
            >
              🤖
            </div>

            <div>
              <div
                style={{
                  fontSize: 12,
                  color: "#4f9ef8",
                  fontWeight: 600,
                  marginBottom: 6,
                }}
              >
                VisLearn AI
              </div>

              <div
                style={{
                  fontSize: 14,
                  color: "#8899b4",
                  lineHeight: 1.65,
                }}
              >
                {message}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* INSERT DELETE */}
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
                color: "#4d6080",
                fontFamily: "monospace",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              INSERT / DELETE
            </div>

            <input
              type="number"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Enter a number..."
              style={{
                width: "100%",
                padding: "10px 14px",
                background: "#141c2a",
                border: "1px solid rgba(99,140,220,0.2)",
                borderRadius: 8,
                color: "#e8ecf4",
                marginBottom: 12,
                outline: "none",
              }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              <button
                onClick={handleInsert}
                style={{
                  padding: 10,
                  background: "#4f9ef8",
                  border: "none",
                  borderRadius: 8,
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                + Insert
              </button>

              <button
                onClick={handleDelete}
                style={{
                  padding: 10,
                  background: "transparent",
                  border: "1px solid rgba(248,123,79,0.4)",
                  borderRadius: 8,
                  color: "#f87b4f",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                − Delete
              </button>
            </div>
          </div>

          {/* SEARCH */}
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
                color: "#4d6080",
                fontFamily: "monospace",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              SEARCH
            </div>

            <input
              type="number"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search value..."
              style={{
                width: "100%",
                padding: "10px 14px",
                background: "#141c2a",
                border: "1px solid rgba(99,140,220,0.2)",
                borderRadius: 8,
                color: "#e8ecf4",
                marginBottom: 12,
                outline: "none",
              }}
            />

            <button
              onClick={handleSearch}
              style={{
                width: "100%",
                padding: 10,
                background: "transparent",
                border: "1px solid rgba(79,248,184,0.3)",
                borderRadius: 8,
                color: "#4ff8b8",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              🔍 Search
            </button>
          </div>
        </div>
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }
      `}</style>
    </div>
  );
}

export default BSTPage;
