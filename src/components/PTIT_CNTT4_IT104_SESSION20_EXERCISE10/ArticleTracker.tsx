import React, { useState } from "react";

export default function ArticleTracker() {
  let articles = [
    { id: 1, title: "Learn React Basics" },
    { id: 2, title: "JavaScript ES6 Guide" },
    { id: 3, title: "CSS Grid and Flexbox" },
    { id: 4, title: "Web Performance Tips" },
  ];

  let [unread, setUnread] = useState(articles);
  let [read, setRead] = useState<{ id: number; title: string }[]>([]);

  let moveToRead = (id: number) => {
    let article = unread.find((item) => item.id === id);
    if (article) {
      setUnread(unread.filter((item) => item.id !== id));
      setRead([...read, article]);
    }
  };
  let moveToUnread = (id: number) => {
    let article = read.find((item) => item.id === id);
    if (article) {
      setRead(read.filter((item) => item.id !== id));
      setUnread([...unread, article]);
    }
  };
  return (
    <div>
      <h2>Bài 10</h2>
      <p>
        Đã đọc: {read.length} / {articles.length}
      </p>
      <h3>Bài viết chưa đọc</h3>
      <ul>
        {unread.map((item) => (
          <li key={item.id}>
            {item.title}{" "}
            <button onClick={() => moveToRead(item.id)}>Đánh dấu đã đọc</button>
          </li>
        ))}
      </ul>

      <h3>Bài viết đã đọc</h3>
      <ul>
        {read.length === 0 ? (
          <li>Chưa có bài viết nào được đọc</li>
        ) : (
          read.map((item) => (
            <li key={item.id}>
              {item.title}{" "}
              <button onClick={() => moveToUnread(item.id)}>
                Đánh dấu chưa đọc
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
