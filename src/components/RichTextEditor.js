"use client";

import { useEffect, useRef } from "react";

const TOOLBAR = [
  { cmd: "bold", label: "B", title: "Bold", className: "font-bold" },
  { cmd: "italic", label: "I", title: "Italic", className: "italic" },
  { cmd: "underline", label: "U", title: "Underline", className: "underline" },
  { cmd: "insertUnorderedList", label: "• List", title: "Bullet list" },
  { cmd: "insertOrderedList", label: "1. List", title: "Numbered list" },
  { cmd: "formatBlock:blockquote", label: "❝", title: "Quote" },
];

export default function RichTextEditor({ value, onChange, placeholder }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== (value || "")) {
      ref.current.innerHTML = value || "";
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const exec = (cmd) => {
    ref.current?.focus();
    if (cmd.startsWith("formatBlock:")) {
      document.execCommand("formatBlock", false, cmd.split(":")[1]);
    } else {
      document.execCommand(cmd, false, null);
    }
    handleInput();
  };

  const handleInput = () => {
    onChange?.(ref.current?.innerHTML || "");
  };

  return (
    <div className="overflow-hidden rounded-lg border border-gray-300 dark:border-gray-700">
      <div className="flex flex-wrap gap-1 border-b border-gray-200 bg-gray-50 p-2 dark:border-gray-700 dark:bg-gray-800">
        {TOOLBAR.map((item) => (
          <button
            key={item.cmd}
            type="button"
            title={item.title}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => exec(item.cmd)}
            className={`rounded px-2 py-1 text-sm hover:bg-gray-200 dark:hover:bg-gray-700 ${item.className || ""}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        data-placeholder={placeholder || "Write your post..."}
        className="prose-editor min-h-[180px] w-full px-3 py-2 text-sm focus:outline-none"
      />
    </div>
  );
}
