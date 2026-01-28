import React from "react";

interface DisclaimerProps {
  variant?: "default" | "compact";
}

export const Disclaimer: React.FC<DisclaimerProps> = ({ variant = "default" }) => {
  if (variant === "compact") {
    return (
      <div style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        background: "#f59e42",
        color: "#222",
        textAlign: "center",
        padding: "0.5rem 0",
        fontSize: "0.95rem",
        zIndex: 1000,
        boxShadow: "0 -2px 8px rgba(0,0,0,0.04)"
      }}>
        <span style={{ marginRight: 8 }}>⚠️</span>
        Demo Only: This website is for demonstration purposes. No real services, authentication, or payments are provided.
      </div>
    );
  }
  return (
    <div style={{
      background: "#f59e42",
      color: "#222",
      borderRadius: 8,
      padding: "1.25rem 1rem",
      margin: "1.5rem 0 0 0",
      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      display: "flex",
      alignItems: "flex-start",
      gap: 12,
      maxWidth: 420,
      fontSize: "1rem"
    }}>
      <span style={{ fontSize: "1.5rem", marginRight: 12 }}>⚠️</span>
      <div>
        <strong>Demonstration Only</strong>
        <div style={{ fontSize: "0.98rem", marginTop: 4 }}>
          This website is for demonstration purposes only. No real services, authentication, or payments provided.
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;
