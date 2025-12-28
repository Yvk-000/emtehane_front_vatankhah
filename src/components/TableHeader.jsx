export default function TableHeader({ onAdd, onSearch, title = "لیست آیتم‌ها", addButtonText = "افزودن" }) {
    return (
      <div className="table-header">
        <h3>{title}</h3>
        <div className="table-actions">
          <input placeholder="جستجو..." onChange={(e) => onSearch(e.target.value)} />
          <button onClick={onAdd}>{addButtonText}</button>
        </div>
      </div>
    );
  }