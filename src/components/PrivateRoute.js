"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import Loader from "./Loader";

export default function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth({ redirectTo: "/login" });
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted || !isAuthenticated) {
    return <Loader label="Checking your session..." />;
  }

  return children;
}
