"use client";

import { useRouter } from "next/navigation";

export default function AppUtilityHeader({ title }: { title: string }) {
  const router = useRouter();
  return <header className="sticky top-0 z-20 border-b border-slate-200 bg-white pt-[env(safe-area-inset-top)] text-[#15204A]">
    <div className="mx-auto flex min-h-16 max-w-3xl items-center px-3">
      <button type="button" onClick={() => { if (window.history.length > 1) router.back(); else router.replace("/app?enter=1"); }} className="min-h-12 rounded-lg px-3 text-sm font-semibold">‹ Back</button>
      <span className="flex-1 text-center font-bold">{title}</span><span className="w-16" />
    </div>
  </header>;
}
