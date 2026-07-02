"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

// Landing page: sends authenticated users to the dashboard.
export default function Home() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) router.replace("/dashboard");
  }, [isAuthenticated, router]);

  return (
    <section className="mx-auto max-w-2xl py-16 text-center">
      <h1 className="text-4xl font-bold tracking-tight">
        Welcome to BlogApp
      </h1>
      <p className="mt-4 text-gray-600 dark:text-gray-400">
        Create, edit, and manage your blog posts. Built with Next.js, Redux
        Toolkit, JWT auth, and TailwindCSS.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link href="/login" className="btn-primary">
          Login
        </Link>
        <Link href="/register" className="btn-secondary">
          Register
        </Link>
      </div>
    </section>
  );
}
