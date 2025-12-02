// src/pages/Docs.jsx
import React, { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import CodeRenderer from "../components/MarkdownViewer";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "../styles/sidebar.css";
import "../styles/content.css";
import "../styles/navbar.css";

/**
 * Auto-import all markdown files in src/docs (raw content).
 * { as: 'raw', eager: true } returns { './docs/file.md': 'file content', ... }
 * Adjust glob path relative to this file location.
 */
const modules = import.meta.glob("../docs/*.md", { as: "raw", eager: true });

export default function Docs() {
  // Convert modules object to an array of { filename, content }
  const files = useMemo(() => {
    return (
      Object.keys(modules)
        .map((path) => {
          // path e.g. ../docs/001-intro.md
          const parts = path.split("/");
          const filename = parts[parts.length - 1];
          const title = filename.replace(/\.md$/, "");
          return {
            filename,
            title,
            content: modules[path],
          };
        })
        // optional: sort by filename alphanumerically (useful if names start with numbers)
        .sort((a, b) =>
          a.filename.localeCompare(b.filename, undefined, { numeric: true })
        )
    );
  }, []);

  // Determine initial selected file from hash or default to first file
  const getInitial = () => {
    const hash = window.location.hash; // e.g. #file=001-intro.md
    if (hash.startsWith("#file=")) {
      const requested = decodeURIComponent(hash.replace("#file=", ""));
      const found = files.find((f) => f.filename === requested);
      if (found) return found.filename;
    }
    return files.length ? files[0].filename : null;
  };

  const [selected, setSelected] = useState(getInitial);

  // update hash when selected changes
  useEffect(() => {
    if (!selected) return;
    window.location.hash = `file=${encodeURIComponent(selected)}`;
  }, [selected]);

  // when files change (initial load), ensure selected exists
  useEffect(() => {
    if (!selected && files.length) {
      setSelected(files[0].filename);
    }
  }, [files]);

  const selectedContent =
    files.find((f) => f.filename === selected)?.content || "";

  return (
    <div className="layout">
      <Navbar />
      <div className="main">
        <Sidebar
          files={files}
          selectedFile={selected}
          onSelect={(filename) => setSelected(filename)}
        />
        <main className="content-area">
          <div className="content-inner">
            <ReactMarkdown
              children={selectedContent}
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
              components={{
                code: CodeRenderer,
              }}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
