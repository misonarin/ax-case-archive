"use client";

import { useRouter } from "next/navigation";

export default function BackToCasesButton({ className = "" }: { className?: string }) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        if (window.history.length > 1) {
          router.back();
          return;
        }

        router.push("/ax-cases");
      }}
      className={`inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-brand hover:text-brand-dark ${className}`}
    >
      목록으로 돌아가기
    </button>
  );
}
