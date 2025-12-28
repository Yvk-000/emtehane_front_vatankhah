export default function DataTable({ data, onEdit, onDelete }) {
    return (
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>نام</th>
            <th>وضعیت</th>
            <th>عملیات</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, i) => (
            <tr key={item.id}>
              <td>{i + 1}</td>
              <td>{item.name}</td>
              <td>{item.status}</td>
              <td>
                <button onClick={() => onEdit(item)}>
                  ویرایش
                </button>
                
                {/* 👈 این قسمت دقیقاً همون چیزیه که نمی‌دونستی کجا بذاری */}
                <button
                  onClick={() => onDelete(item.id)}
                  style={{
                    background: "#ef4444",
                    marginRight: "8px"  // فاصله از دکمه ویرایش (چون راست‌چین هستیم)
                  }}
                >
                  حذف
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }