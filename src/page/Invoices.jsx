import { useState } from "react";
import Popup from "../components/Popup";
import InvoiceDetail from "../components/InvoiceDetail";

const ITEMS_PER_PAGE = 5;

// دیتای اولیه (items خالی هست تا وقتی فاکتور جدید بسازی پر بشه)
const initialInvoices = [
  { id: 1001, date: "1403/09/15", customer: "علی رضایی", total: 2500000, status: "پرداخت شده", items: [] },
  { id: 1002, date: "1403/09/10", customer: "سارا محمدی", total: 1800000, status: "در انتظار پرداخت", items: [] },
  { id: 1003, date: "1403/09/05", customer: "شرکت نوین", total: 5200000, status: "پرداخت شده", items: [] },
  { id: 1004, date: "1403/08/28", customer: "حسن پور", total: 890000, status: "لغو شده", items: [] },
  { id: 1005, date: "1403/08/20", customer: "زهرا احمدی", total: 3100000, status: "در انتظار پرداخت", items: [] },
];

export default function Invoices() {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [open, setOpen] = useState(false); // پاپ‌آپ افزودن/ویرایش
  const [editItem, setEditItem] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false); // پاپ‌آپ نمایش جزئیات
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [toast, setToast] = useState(null);

  // جستجوی هوشمند
  const filtered = invoices.filter(i => {
    if (!search.trim()) return true;

    const searchLower = search.toLowerCase().trim();

    // جستجو در مشتری (حساس به کوچک/بزرگ نیست)
    if (i.customer.toLowerCase().includes(searchLower)) return true;
    // جستجو در تاریخ
    if (i.date.includes(search)) return true;
    // جستجو در شماره فاکتور (حتی بخشی از عدد)
    if (i.id.toString().includes(search)) return true;

    return false;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // ذخیره فاکتور (جدید یا ویرایش)
  const saveInvoice = (newInvoice) => {
    setInvoices(prev => {
      if (editItem) {
        return prev.map(inv => inv.id === editItem.id ? newInvoice : inv);
      }
      return [...prev, newInvoice];
    });
    setOpen(false);
    setEditItem(null);
    setCurrentPage(1);
    showToast(editItem ? "فاکتور با موفقیت ویرایش شد" : "فاکتور جدید با موفقیت اضافه شد");
  };

  // حذف فاکتور
  const deleteInvoice = (id) => {
    if (window.confirm("آیا از حذف این فاکتور مطمئن هستید؟")) {
      setInvoices(prev => prev.filter(i => i.id !== id));
      showToast("فاکتور با موفقیت حذف شد");
    }
  };

  return (
    <div className="card">
      {/* هدر با جستجو و افزودن */}
      <div className="table-header">
        <h3>لیست فاکتورها</h3>
        <div className="table-actions">
          <input
            placeholder="جستجو (شماره فاکتور، مشتری، تاریخ)..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
          <button onClick={() => {
            setEditItem(null);
            setOpen(true);
          }}>
            افزودن فاکتور جدید
          </button>
        </div>
      </div>

      {/* جدول فاکتورها */}
      <table>
        <thead>
          <tr>
            <th>شماره فاکتور</th>
            <th>تاریخ</th>
            <th>مشتری</th>
            <th>مبلغ کل</th>
            <th>وضعیت</th>
            <th>عملیات</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.date}</td>
              <td>{item.customer}</td>
              <td>{item.total.toLocaleString()} تومان</td>
              <td>
                <span style={{
                  color: item.status === "پرداخت شده" ? "#10b981" : 
                         item.status === "لغو شده" ? "#ef4444" : "#f59e0b",
                  fontWeight: "bold"
                }}>
                  {item.status}
                </span>
              </td>
              <td>
                <button
                  onClick={() => {
                    setSelectedInvoice(item);
                    setDetailOpen(true);
                  }}
                  style={{ background: "#6366f1", marginLeft: "4px" }}
                >
                  👁 نمایش
                </button>
                <button
                  onClick={() => {
                    setEditItem(item);
                    setOpen(true);
                  }}
                  style={{ marginLeft: "4px" }}
                >
                  ویرایش
                </button>
                <button className="delete" onClick={() => deleteInvoice(item.id)}>
                  حذف
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* صفحه‌بندی */}
      <div className="pagination">
        <button
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          قبلی
        </button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            className={currentPage === i + 1 ? "active" : ""}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          بعدی
        </button>
      </div>

      {/* پاپ‌آپ افزودن/ویرایش */}
      {open && (
        <Popup
          editItem={editItem}
          onSubmit={saveInvoice}
          onClose={() => {
            setOpen(false);
            setEditItem(null);
          }}
        />
      )}

      {/* پاپ‌آپ نمایش جزئیات + پرینت */}
      {detailOpen && selectedInvoice && (
        <InvoiceDetail
          invoice={selectedInvoice}
          onClose={() => setDetailOpen(false)}
        />
      )}

      {/* پیام Toast */}
      {toast && (
        <div style={{
          position: "fixed",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          background: "#10b981",
          color: "white",
          padding: "12px 24px",
          borderRadius: "8px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          zIndex: 1000,
          animation: "slideUp 0.4s ease"
        }}>
          {toast}
        </div>
      )}
    </div>
  );
}