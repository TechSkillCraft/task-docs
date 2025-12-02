// src/components/MarkdownViewer.jsx
import React, { useCallback, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";
import "../styles/markdown.css"; // your css file

export default function MarkdownViewer({
  content = "",
  theme = "light",
  filename,
}) {
  const [copiedLine, setCopiedLine] = useState(false);
  const mdRef = useRef(null);

  const handleCopyBlock = useCallback(async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLine(true);
      setTimeout(() => setCopiedLine(false), 1200);
    } catch {
      alert("Copy failed");
    }
  }, []);

  const handleCopyAll = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(content || "");
      setCopiedLine(true);
      setTimeout(() => setCopiedLine(false), 1200);
    } catch {
      alert("Copy failed");
    }
  }, [content]);

  // ✅ Only one code block for all languages
  const CodeBlock = ({ inline, className, children, ...props }) => {
    const codeString = React.Children.toArray(children)
      .map((child) =>
        typeof child === "string" ? child : child.props?.children || ""
      )
      .join("");

    if (inline) {
      return (
        <code className={className} {...props}>
          {codeString}
        </code>
      );
    }

    return (
      <div className={`code-block ${theme}`}>
        <button
          className="copy-code-btn"
          onClick={() => handleCopyBlock(codeString)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7 5C7 3.34315 8.34315 2 10 2H19C20.6569 2 22 3.34315 22 5V14C22 15.6569 20.6569 17 19 17H17V19C17 20.6569 15.6569 22 14 22H5C3.34315 22 2 20.6569 2 19V10C2 8.34315 3.34315 7 5 7H7V5ZM9 7H14C15.6569 7 17 8.34315 17 10V15H19C19.5523 15 20 14.5523 20 14V5C20 4.44772 19.5523 4 19 4H10C9.44772 4 9 4.44772 9 5V7ZM5 9C4.44772 9 4 9.44772 4 10V19C4 19.5523 4.44772 20 5 20H14C14.5523 20 15 19.5523 15 19V10C15 9.44772 14.5523 9 14 9H5Z"
            />
          </svg>
          <span className="copy-tooltip">Copy</span>
        </button>

        <pre>
          <code className={className} {...props}>
            {codeString}
          </code>
        </pre>
      </div>
    );
  };

  // ✅ Image renderer
  const ImageRenderer = ({ node, ...props }) => {
    return (
      <img
        {...props}
        style={{
          maxWidth: "80%",
          height: "auto",
          display: "block",
          margin: "12px 0",
          borderRadius: "6px",
        }}
        alt={props.alt || ""}
      />
    );
  };

  return (
    <div className={`markdown-wrap ${theme}`} ref={mdRef}>
      <div className="markdown-header">
        <div className="markdown-filename">
          {filename ? filename.replace(".md", "") : ""}
        </div>
        <div className="markdown-actions">
          <button onClick={handleCopyAll}>Copy MD</button>
        </div>
      </div>

      <div className="markdown-body">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
          components={{
            code: CodeBlock,
            img: ImageRenderer,
          }}
        >
          {content}
        </ReactMarkdown>
      </div>

      {copiedLine && <div className="copy-toast">Copied ✔</div>}
    </div>
  );
}
