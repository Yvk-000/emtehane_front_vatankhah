import { useEffect } from "react";

export default function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000); // ۳ ثانیه بعد خودش بسته بشه

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="toast">
      <span>{message}</span>
      <button onClick={onClose} style={{ marginLeft: "10px", background: "none", border: "none", color: "#fff", fontSize: "18px", cursor: "pointer" }}>
        ×
      </button>
    </div>
  );
}