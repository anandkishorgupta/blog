"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import PrivateRoute from "@/components/PrivateRoute";
import PostCard from "@/components/PostCard";
import Loader from "@/components/Loader";
import { usePosts } from "@/hooks/usePosts";
import { useAuth } from "@/hooks/useAuth";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { stripHtml } from "@/lib/sanitize";

const PAGE_SIZE = 9;

function Dashboard() {
  const { user } = useAuth();
  const { posts, loading, error, mutating, refetch, remove } = usePosts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [deletingId, setDeletingId] = useState(null);
  const sentinelRef = useRef(null);

  // Search + category filter.
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchesCategory = category === "All" || getCategory(p) === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      const title = p.title?.toLowerCase() || "";
      const body = stripHtml(p.body).toLowerCase();
      return title.includes(q) || body.includes(q);
    });
  }, [posts, query, category]);

  // Reset paging when the filter set changes.
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, category]);

  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  // Infinite scroll via IntersectionObserver.
  useEffect(() => {
    if (!hasMore) return;
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible((v) => v + PAGE_SIZE);
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, shown.length]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this post?")) return;
    setDeletingId(id);
    await remove(id);
    setDeletingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Welcome back, {user?.name || user?.username}. Manage your posts below.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row">
          <input
            type="search"
            placeholder="Search posts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input sm:max-w-xs"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input sm:max-w-[12rem]"
            aria-label="Filter by category"
          >
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <button onClick={refetch} className="btn-secondary" disabled={loading}>
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
          {error}
        </div>
      )}

      {loading ? (
        <Loader label="Loading posts..." />
      ) : filtered.length === 0 ? (
        <p className="py-12 text-center text-gray-500 dark:text-gray-400">
          No posts found.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onDelete={handleDelete}
                deleting={mutating && deletingId === post.id}
              />
            ))}
          </div>
          {hasMore && (
            <div ref={sentinelRef} className="py-6">
              <Loader label="Loading more..." />
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <PrivateRoute>
      <Dashboard />
    </PrivateRoute>
  );
}
