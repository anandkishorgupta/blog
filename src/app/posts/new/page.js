"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PrivateRoute from "@/components/PrivateRoute";
import PostForm from "@/components/PostForm";
import { usePosts } from "@/hooks/usePosts";

function NewPost() {
  const router = useRouter();
  const { create, mutating, error } = usePosts({ autoFetch: false });
  const [submitError, setSubmitError] = useState(null);

  const handleSubmit = async (data) => {
    setSubmitError(null);
    const ok = await create(data);
    if (ok) router.push("/dashboard");
    else setSubmitError(error || "Failed to create post.");
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Create Post</h1>
      {submitError && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
          {submitError}
        </div>
      )}
      <PostForm
        onSubmit={handleSubmit}
        submitting={mutating}
        submitLabel="Create Post"
      />
    </div>
  );
}

export default function NewPostPage() {
  return (
    <PrivateRoute>
      <NewPost />
    </PrivateRoute>
  );
}
