import { useState, useEffect } from "react";

export default function Popup({ onClose, onSubmit, editItem }) {
  const [customer, setCustomer] = useState("");
  const [date, setDate] = useState(new Date().toLocaleDateString('fa-IR'));
  const [items, setItems] = useState([]);
  const [currentItem, setCurrentItem] = useState({ name: "", qty: 1, price: 0 });

  useEffect(() => {
    if (editItem) {
      setCustomer(editItem.customer || "");
      setDate(editItem.date || new Date().toLocaleDateString('fa-IR'));
      setItems(editItem.items || []);
    } else {
      setCustomer("");
      setDate(new Date().toLocaleDateString('fa-IR'));
      setItems([]);
      setCurrentItem({ name: "", qty: 1, price: 0 });
    }
  }, [editItem]);

  const addItem = () => {
    if (!currentItem.name || currentItem.qty <= 0 || currentItem.price <= 0) {
      alert("لطفاً نام کالا، تعداد و قیمت را درست وارد کنید");
      return;
    }
    setItems([...items, {
      ...currentItem,
      total: currentItem.qty * currentItem.price
    }]);
    setCurrentItem({ name: "", qty: 1, price: 0 });
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const grandTotal = items.reduce((sum, item) => sum + item.total, 0, 0);

  const handleSubmit = () => {
    if (!customer.trim()) {
      alert("نام مشتری را وارد کنید");
      return;
    }
    if (items.length === 0) {
      alert("حداقل یک آیتم به فاکتور اضافه کنید");
      return;
    }

    onSubmit({
      id: editItem?.id || Date.now(),
      customer,
      date,
      total: grandTotal,
      status: editItem?.status || "در انتظار پرداخت",
      items // ذخیره آیتم‌ها برای نمایش جزئیات بعدی
    });
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div
        className="popup-box"
        style={{
          width: "800px",
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "20px",
          background: "#fff",
          borderRadius: "10px"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 style={{ textAlign: "center", marginBottom: "25px", fontSize: "22px" }}>
          {editItem ? "ویرایش فاکتور" : "افزودن فاکتور جدید"}
        </h3>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "25px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>نام مشتری</label>
            <input
              style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              placeholder="مثلاً: علی رضایی"
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>تاریخ</label>
            <input
              style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="مثلاً: 1403/09/15"
            />
          </div>
        </div>

        <h4 style={{ margin: "20px 0 15px", fontWeight: "bold" }}>آیتم‌های فاکتور</h4>

        <div style={{ display: "grid", gridTemplateColumns: "3fr 1fr 1.5fr auto", gap: "10px", marginBottom: "15px" }}>
          <input
            placeholder="نام کالا"
            value={currentItem.name}
            onChange={(e) => setCurrentItem({ ...currentItem, name: e.target.value })}
            style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
          <input
            type="number"
            placeholder="تعداد"
            value={currentItem.qty}
            onChange={(e) => setCurrentItem({ ...currentItem, qty: Number(e.target.value) || 1 })}
            min="1"
            style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
          <input
            type="number"
            placeholder="قیمت واحد (تومان)"
            value={currentItem.price}
            onChange={(e) => setCurrentItem({ ...currentItem, price: Number(e.target.value) || 0 })}
            min="0"
            style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
          />
          <button
            onClick={addItem}
            style={{ background: "#10b981", color: "white", padding: "10px", borderRadius: "6px" }}
          >
            افزودن آیتم
          </button>
        </div>

        {items.length > 0 && (
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "25px" }}>
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th style={{ padding: "12px", border: "1px solid #ddd", textAlign: "right" }}>کالا</th>
                <th style={{ padding: "12px", border: "1px solid #ddd" }}>تعداد</th>
                <th style={{ padding: "12px", border: "1px solid #ddd" }}>قیمت واحد</th>
                <th style={{ padding: "12px", border: "1px solid #ddd" }}>مبلغ</th>
                <th style={{ padding: "12px", border: "1px solid #ddd" }}></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index}>
                  <td style={{ padding: "12px", border: "1px solid #ddd", textAlign: "right" }}>{item.name}</td>
                  <td style={{ padding: "12px", border: "1px solid #ddd", textAlign: "center" }}>{item.qty}</td>
                  <td style={{ padding: "12px", border: "1px solid #ddd" }}>{item.price.toLocaleString()} تومان</td>
                  <td style={{ padding: "12px", border: "1px solid #ddd" }}>{item.total.toLocaleString()} تومان</td>
                  <td style={{ padding: "12px", border: "1px solid #ddd", textAlign: "center" }}>
                    <button
                      onClick={() => removeItem(index)}
                      style={{ background: "#ef4444", color: "white", padding: "6px 12px", borderRadius: "4px" }}
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div style={{ textAlign: "right", fontSize: "22px", fontWeight: "bold", margin: "30px 0", color: "#1e293b" }}>
          جمع کل فاکتور: {grandTotal.toLocaleString()} تومان
        </div>

        <div style={{ textAlign: "left" }}>
          <button
            onClick={handleSubmit}
            style={{ padding: "12px 30px", fontSize: "18px", background: "#2563eb", color: "white", borderRadius: "6px" }}
          >
            {editItem ? "ذخیره تغییرات" : "ثبت فاکتور"}
          </button>
          <button
            onClick={onClose}
            style={{ padding: "12px 30px", fontSize: "18px", background: "#6b7280", color: "white", borderRadius: "6px", marginRight: "15px" }}
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}