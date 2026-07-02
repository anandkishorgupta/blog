"use client";

import Link from "next/link";
import { useMemo } from "react";
import { sanitizeHtml } from "@/lib/sanitize";
import { getCategory } from "@/lib/categories";

export default function PostCard({ post, onDelete, deleting }) {
  const safeBody = useMemo(() => sanitizeHtml(post.body), [post.body]);

  return (
    <article className="card flex flex-col gap-3">
      <span className="badge w-fit">{getCategory(post)}</span>
      <h3 className="text-lg font-semibold capitalize leading-snug">
        {post.title}
      </h3>
      <div
        className="post-content line-clamp-3 text-sm text-gray-600 dark:text-gray-400"
        dangerouslySetInnerHTML={{ __html: safeBody }}
      />
      <div className="mt-auto flex items-center gap-2 pt-2">
        <Link href={`/posts/${post.id}/edit`} className="btn-secondary">
          Edit
        </Link>
        <button
          onClick={() => onDelete(post.id)}
          disabled={deleting}
          className="btn-danger"
        >
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </article>
  );
}
