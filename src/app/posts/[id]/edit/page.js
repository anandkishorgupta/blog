"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useSelector } from "react-redux";
import PrivateRoute from "@/components/PrivateRoute";
import PostForm from "@/components/PostForm";
import Loader from "@/components/Loader";
import { usePosts } from "@/hooks/usePosts";
import { selectPostById } from "@/store/postsSlice";
import { fetchPostRequest } from "@/lib/api";

function EditPost() {
  const router = useRouter();
  const { id } = useParams();
  const { update, mutating } = usePosts({ autoFetch: false });

  // Prefer the post already in the store, otherwise fetch it directly.
  const postFromStore = useSelector(selectPostById(id));
  const [post, setPost] = useState(postFromStore || null);
  const [loading, setLoading] = useState(!postFromStore);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (postFromStore) {
      setPost(postFromStore);
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    fetchPostRequest(id)
      .then((data) => {
        if (active) {
          setPost(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setError("Could not load this post.");
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [id, postFromStore]);

  const handleSubmit = async (data) => {
    setError(null);
    const ok = await update(id, data);
    if (ok) router.push("/dashboard");
    else setError("Failed to update post.");
  };

  if (loading) return <Loader label="Loading post..." />;

  if (error && !post) {
    return (
      <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
        {error}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Edit Post</h1>
      {error && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
          {error}
        </div>
      )}
      <PostForm
        initialValues={post}
        onSubmit={handleSubmit}
        submitting={mutating}
        submitLabel="Update Post"
      />
    </div>
  );
}

export default function EditPostPage() {
  return (
    <PrivateRoute>
      <EditPost />
    </PrivateRoute>
  );
}
