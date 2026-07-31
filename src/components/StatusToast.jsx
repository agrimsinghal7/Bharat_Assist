import React, { useEffect } from "react";
import { CheckCircle2, AlertTriangle } from "lucide-react";

export default function StatusToast({
  message,
  type = "info",
  visible,
  onClose,
}) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => onClose && onClose(), 2600);
    return () => window.clearTimeout(timer);
  }, [visible, onClose]);

  if (!visible) return null;

  const styles = {
    success: {
      borderColor: "rgba(0, 230, 118, 0.35)",
      background: "rgba(0, 230, 118, 0.14)",
      color: "var(--primary-green)",
    },
    warning: {
      borderColor: "rgba(255, 159, 28, 0.35)",
      background: "rgba(255, 159, 28, 0.14)",
      color: "var(--primary-amber)",
    },
    info: {
      borderColor: "rgba(0, 176, 255, 0.35)",
      background: "rgba(0, 176, 255, 0.12)",
      color: "var(--primary-blue)",
    },
  };

  return (
    <div
      style={{
        position: "fixed",
        right: "20px",
        bottom: "20px",
        zIndex: 1000,
        minWidth: "280px",
        maxWidth: "360px",
        padding: "14px 16px",
        borderRadius: "var(--radius-md)",
        border: "1px solid",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        boxShadow: "0 12px 32px rgba(0, 0, 0, 0.35)",
        ...styles[type],
      }}
    >
      {type === "warning" ? (
        <AlertTriangle size={18} />
      ) : (
        <CheckCircle2 size={18} />
      )}
      <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>{message}</div>
    </div>
  );
}
