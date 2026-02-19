import React from "react";

function CodeBlock({ children }) {
  return (
    <pre style={{
      background: "#1e1e1e",
      color: "#00ff9c",
      padding: "15px",
      borderRadius: "10px",
      overflowX: "auto"
    }}>
      <code>{children}</code>
    </pre>
  );
}

export default CodeBlock;