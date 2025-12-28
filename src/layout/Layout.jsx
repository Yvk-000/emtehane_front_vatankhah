import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Tabs from "../components/Tabs";
import Dashboard from "../page/Dashboard";
import Invoices from "../page/Invoices";
// اگر فایل‌ها تو پوشه pages هستن، این دو خط رو فعال کن و بالایی‌ها رو کامنت کن:
// import Dashboard from "../pages/Dashboard";
// import Invoices from "../pages/Invoices";

export default function Layout() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false); // برای منو همبرگری موبایل

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <>
      <Header />
      <div style={{ display: "flex", minHeight: "calc(100vh - 60px)" }}>
        {/* سایدبار با قابلیت همبرگری */}
        <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />

        {/* محتوای اصلی */}
        <main style={{ flex: 1, padding: "1rem", transition: "margin-left 0.3s ease" }}>
          {/* تب‌ها */}
          <Tabs onTabChange={setActiveTab} />

          {/* نمایش محتوای تب فعال */}
          {activeTab === "dashboard" && <Dashboard />}
          {activeTab === "invoices" && <Invoices />}
        </main>
      </div>
    </>
  );
}