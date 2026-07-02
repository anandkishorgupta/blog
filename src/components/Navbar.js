"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const authed = mounted && isAuthenticated;

  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-950/80">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href={authed ? "/dashboard" : "/"} className="text-lg font-bold">
          📝 BlogApp
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {authed ? (
            <>
              <span className="hidden text-sm text-gray-600 sm:inline dark:text-gray-400">
                {user?.name || user?.username}
              </span>
              <Link href="/posts/new" className="btn-primary">
                New Post
              </Link>
              <button onClick={logout} className="btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-secondary">
                Login
              </Link>
              <Link href="/register" className="btn-primary">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
