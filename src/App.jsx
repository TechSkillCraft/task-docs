// src/App.jsx
import React, { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import MarkdownViewer from "./components/MarkdownViewer";
import "./styles/app.css";

/**
 * Auto-import all markdown files in src/docs (raw content).
 * Eager load so we have filenames on startup.
 */
const modules = import.meta.glob("./docs/*.md", { as: "raw", eager: true });

export default function App() {
  // build files array from modules
  const files = useMemo(() => {
    return Object.keys(modules)
      .map((path) => {
        // path like './docs/001-hello.md'
        const parts = path.split("/");
        const filename = parts[parts.length - 1];
        return {
          filename,
          title: filename.replace(/\.md$/, ""),
          content: modules[path],
        };
      })
      .sort((a, b) =>
        a.filename.localeCompare(b.filename, undefined, { numeric: true })
      );
  }, []);

  // init selected from hash (#file=filename.md) or first file
  const getInitial = () => {
    const hash = window.location.hash;
    if (hash && hash.startsWith("#file=")) {
      const name = decodeURIComponent(hash.replace("#file=", ""));
      if (files.find((f) => f.filename === name)) return name;
    }
    return files.length ? files[0].filename : null;
  };

  const [selectedFile, setSelectedFile] = useState(getInitial);
  const [theme, setTheme] = useState(
    localStorage.getItem("tt_theme") || "light"
  );

  useEffect(() => {
    if (!selectedFile && files.length) setSelectedFile(files[0].filename);
    // persist theme
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("tt_theme", theme);
  }, [files, selectedFile, theme]);

  useEffect(() => {
    if (selectedFile) {
      window.location.hash = `file=${encodeURIComponent(selectedFile)}`;
    }
  }, [selectedFile]);

  return (
    <div className="app-root">
      <Navbar
        title="Daily Task Docs"
        theme={theme}
        onToggleTheme={() =>
          setTheme((t) => (t === "light" ? "dark" : "light"))
        }
      />
      <div className="app-body">
        <Sidebar
          files={files}
          selectedFile={selectedFile}
          onSelect={(fn) => setSelectedFile(fn)}
        />
        <main className="app-content">
          <MarkdownViewer
            // pass content (string) directly to avoid another fetch
            content={
              files.find((f) => f.filename === selectedFile)?.content || ""
            }
            theme={theme}
            filename={selectedFile}
          />
        </main>
      </div>
    </div>
  );
}
