// src/components/Sidebar.jsx
import React, { useMemo, useState } from "react";

export default function Sidebar({ files = [], selectedFile, onSelect }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    if (!q) return files;
    const s = q.toLowerCase();
    return files.filter(
      (f) =>
        f.filename.toLowerCase().includes(s) ||
        f.title.toLowerCase().includes(s) ||
        f.content?.toLowerCase().includes(s)
    );
  }, [files, q]);

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <input
          className="sidebar-search"
          placeholder="Search docs..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <ul className="sidebar-list" role="list">
        {filtered.map((f) => {
          const clean = f.title.replace(/\.md$/, "").replace(/-/g, " ");
          const label = clean.replace(/\b\w/g, (c) => c.toUpperCase());
          return (
            <li
              key={f.filename}
              className={`sidebar-item ${
                selectedFile === f.filename ? "active" : ""
              }`}
              onClick={() => onSelect(f.filename)}
            >
              <div className="sidebar-item-title">{label}</div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
