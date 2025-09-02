import React, { useState } from "react";

export default function Search() {
  let data = [
    {
      id: 1,
      name: "Apple iPhone 13",
      description: "Smartphone mới nhất của Apple",
    },
    {
      id: 2,
      name: "Samsung Galaxy S21",
      description: "Smartphone flagship của Samsung",
    },
    {
      id: 3,
      name: "OnePlus 9 Pro",
      description: "Smartphone hiệu suất cao từ OnePlus",
    },
    {
      id: 4,
      name: "Google Pixel 6",
      description: "Điện thoại thông minh của Google",
    },
    {
      id: 5,
      name: "Xiaomi Mi 11",
      description: "Điện thoại thông minh giá rẻ",
    },
  ];
  let [search, setSearch] = useState("");
  let handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  let check = search.trim().toLowerCase();
  let filtered = data.filter(
    (item) =>
      !check || item.name.toLowerCase().includes(check)
  );
  return (
    <div>
      <h2>Bài 9</h2>
      <input
        type="text"
        placeholder="Nhập từ khóa tìm kiếm..."
        value={search}
        onChange={handleChange}
      />
      <ul>
        {filtered.length > 0 ? (
          filtered.map((item) => (
            <li key={item.id}>
              <b>{item.name}</b>: {item.description}
            </li>
          ))
        ) : (
          <li>Không có kết quả nào</li>
        )}
      </ul>
    </div>
  );
}
