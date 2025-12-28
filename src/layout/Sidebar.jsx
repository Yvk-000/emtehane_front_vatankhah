import { useState } from "react";

export default function Sidebar({ isOpen, onToggle }) {
  return (
    <>
      {/* دکمه همبرگر برای موبایل */}
      <button
        onClick={onToggle}
        style={{
          display: isOpen ? "none" : "block",
          position: "fixed",
          top: "70px",
          left: "10px",
          zIndex: 999,
          background: "#1e293b",
          color: "white",
          border: "none",
          padding: "10px",
          borderRadius: "6px",
          fontSize: "20px",
          cursor: "pointer"
        }}
      >
        ☰
      </button>

      <aside style={{
        width: "220px",
        background: "#fff",
        borderLeft: "1px solid #e5e7eb",
        padding: "1rem",
        position: "fixed",
        top: "60px",
        bottom: 0,
        left: isOpen ? "0" : "-240px",
        transition: "left 0.3s ease",
        zIndex: 998
      }}>
        <b>منو</b>
        <ul style={{ listStyle: "none", marginTop: "1rem" }}>
          <li className="active" style={{ padding: "0.8rem", borderRadius: "6px", margin: "4px 0" }}>
            داشبورد
          </li>
          <li style={{ padding: "0.8rem", borderRadius: "6px", margin: "4px 0", cursor: "pointer" }}>
            فاکتورها
          </li>
          <li style={{ padding: "0.8rem", borderRadius: "6px", margin: "4px 0", cursor: "pointer" }}>
            گزارش‌ها
          </li>
        </ul>
      </aside>

      {/* پس‌زمینه تیره وقتی منو بازه */}
      {isOpen && (
        <div
          onClick={onToggle}
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 997
          }}
        />
      )}
    </>
  );
}