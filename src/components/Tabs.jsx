import { useState } from "react";

export default function Tabs({ onTabChange }) {
  const [activeTab, setActiveTab] = useState("dashboard"); // پیش‌فرض داشبورد

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    onTabChange(tab);
  };

  return (
    <div className="tabs">
      <button
        className={activeTab === "dashboard" ? "active" : ""}
        onClick={() => handleTabClick("dashboard")}
      >
        داشبورد
      </button>
      <button
        className={activeTab === "invoices" ? "active" : ""}
        onClick={() => handleTabClick("invoices")}
      >
        فاکتورها
      </button>
    </div>
  );
}