"use client";

// Simple spinner used across loading states.
export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12 text-gray-500 dark:text-gray-400">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-indigo-600" />
      <span className="text-sm">{label}</span>
    </div>
  );
}
