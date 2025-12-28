export default function InvoiceDetail({ invoice, onClose }) {
    const handlePrint = () => {
      window.print();
    };
  
    return (
      <div className="popup-overlay" onClick={onClose}>
        <div
          className="popup-box"
          style={{
            width: "900px",
            maxHeight: "90vh",
            overflowY: "auto",
            padding: "30px",
            background: "#fff",
            borderRadius: "12px"
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#1e293b" }}>
            جزئیات فاکتور شماره {invoice.id}
          </h2>
  
          <div style={{ marginBottom: "30px", fontSize: "18px", lineHeight: "2" }}>
            <p><strong>مشتری:</strong> {invoice.customer}</p>
            <p><strong>تاریخ:</strong> {invoice.date}</p>
            <p><strong>وضعیت:</strong> 
              <span style={{
                color: invoice.status === "پرداخت شده" ? "#10b981" : 
                       invoice.status === "لغو شده" ? "#ef4444" : "#f59e0b",
                fontWeight: "bold"
              }}>
                {invoice.status}
              </span>
            </p>
          </div>
  
          <h3 style={{ margin: "30px 0 15px" }}>آیتم‌های فاکتور</h3>
  
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "30px" }}>
            <thead>
              <tr style={{ background: "#f1f5f9" }}>
                <th style={{ padding: "15px", border: "1px solid #ddd", textAlign: "right" }}>کالا</th>
                <th style={{ padding: "15px", border: "1px solid #ddd" }}>تعداد</th>
                <th style={{ padding: "15px", border: "1px solid #ddd" }}>قیمت واحد</th>
                <th style={{ padding: "15px", border: "1px solid #ddd" }}>مبلغ</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items && invoice.items.length > 0 ? (
                invoice.items.map((item, index) => (
                  <tr key={index}>
                    <td style={{ padding: "15px", border: "1px solid #ddd", textAlign: "right" }}>{item.name}</td>
                    <td style={{ padding: "15px", border: "1px solid #ddd", textAlign: "center" }}>{item.qty}</td>
                    <td style={{ padding: "15px", border: "1px solid #ddd" }}>{item.price.toLocaleString()} تومان</td>
                    <td style={{ padding: "15px", border: "1px solid #ddd" }}>{item.total.toLocaleString()} تومان</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center", padding: "20px" }}>
                    هیچ آیتمی ثبت نشده
                  </td>
                </tr>
              )}
            </tbody>
          </table>
  
          <div style={{ textAlign: "right", fontSize: "24px", fontWeight: "bold", margin: "40px 0", color: "#1e293b" }}>
            جمع کل فاکتور: {invoice.total.toLocaleString()} تومان
          </div>
  
          <div style={{ textAlign: "left" }}>
            <button
              onClick={handlePrint}
              style={{
                padding: "14px 30px",
                fontSize: "18px",
                background: "#059669",
                color: "white",
                borderRadius: "8px",
                marginLeft: "15px"
              }}
            >
              🖨 پرینت فاکتور
            </button>
            <button
              onClick={onClose}
              style={{
                padding: "14px 30px",
                fontSize: "18px",
                background: "#6b7280",
                color: "white",
                borderRadius: "8px"
              }}
            >
              بستن
            </button>
          </div>
        </div>
      </div>
    );
  }