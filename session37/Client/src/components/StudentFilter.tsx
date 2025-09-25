export default function StudentFilter() {
  return (
    <div className="controls">
      <input type="text" placeholder="Tìm theo tên" className="input-search" />
      <select className="select">
        <option value="">Tất cả</option>
        <option value="10">Khối 10</option>
        <option value="11">Khối 11</option>
        <option value="12">Khối 12</option>
      </select>
      <select className="select">
        <option value="az">Name A → Z</option>
        <option value="za">Name Z → A</option>
      </select>
      <button className="btn btn-clear">CLEAR</button>
    </div>
  );
}
