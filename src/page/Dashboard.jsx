import { useState } from "react";
import DataTable from "../components/DataTable";
import Popup from "../components/Popup";
import TableHeader from "../components/TableHeader";
import Pagination from "../components/Pagination";
import Toast from "../components/Toast";
import { initialData } from "../data/mockData";

const ITEMS_PER_PAGE = 5;

export default function Dashboard() {
  const [data, setData] = useState(initialData);
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [toast, setToast] = useState(null);

  const filteredData = data.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const showToast = (message) => {
    setToast(message);
  };

  const saveItem = (item) => {
    setData(prev => {
      const exists = prev.find(i => i.id === item.id);
      if (exists) {
        return prev.map(i => i.id === item.id ? item : i);
      }
      return [...prev, item];
    });
    setEditItem(null);
    setOpen(false);
    setCurrentPage(1);
    showToast(exists ? "آیتم با موفقیت ویرایش شد" : "آیتم جدید با موفقیت اضافه شد");
  };

  const deleteItem = (id) => {
    if (window.confirm("آیا مطمئن هستید که می‌خواهید این آیتم را حذف کنید؟")) {  // confirm ساده برای جلوگیری از حذف اشتباهی
      setData(prev => prev.filter(i => i.id !== id));
      setCurrentPage(1);
      showToast("آیتم با موفقیت حذف شد");
    }
  };

  return (
    <div className="card">
      <TableHeader
        onAdd={() => {
          setEditItem(null);
          setOpen(true);
        }}
        onSearch={setSearch}
      />

      <DataTable
        data={paginatedData}
        onEdit={(item) => {
          setEditItem(item);
          setOpen(true);
        }}
        onDelete={deleteItem}  // این رو اضافه کردیم
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {open && (
        <Popup
          editItem={editItem}
          onSubmit={saveItem}
          onClose={() => {
            setOpen(false);
            setEditItem(null);
          }}
        />
      )}

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}