"use client";

import { CATEGORIES } from "@/lib/categories";
import { stripHtml } from "@/lib/sanitize";
import { useState } from "react";
import RichTextEditor from "./RichTextEditor";

export default function PostForm({ initialValues, onSubmit, submitting, submitLabel }) {
  const [values, setValues] = useState({
    title: initialValues?.title || "",
    body: initialValues?.body || "",
    category: initialValues?.category || CATEGORIES[0],
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!values.title.trim()) next.title = "Title is required.";
    else if (values.title.trim().length < 3)
      next.title = "Title must be at least 3 characters.";

    const plain = stripHtml(values.body);
    if (!plain) next.body = "Content is required.";
    else if (plain.length < 10)
      next.body = "Content must be at least 10 characters.";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBodyChange = (html) => {
    setValues((prev) => ({ ...prev, body: html }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        title: values.title.trim(),
        body: values.body,
        category: values.category,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-4" noValidate>
      <div>
        <label htmlFor="title" className="label">
          Title
        </label>
        <input
          id="title"
          name="title"
          value={values.title}
          onChange={handleChange}
          className="input"
          placeholder="An interesting title"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title}</p>
        )}
      </div>

      <div>
        <label htmlFor="category" className="label">
          Category
        </label>
        <select
          id="category"
          name="category"
          value={values.category}
          onChange={handleChange}
          className="input"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="label">Content</label>
        <RichTextEditor
          value={values.body}
          onChange={handleBodyChange}
          placeholder="Write your post here..."
        />
        {errors.body && (
          <p className="mt-1 text-sm text-red-600">{errors.body}</p>
        )}
      </div>

      <button type="submit" disabled={submitting} className="btn-primary w-full">
        {submitting ? "Saving..." : submitLabel || "Save Post"}
      </button>
    </form>
  );
}
