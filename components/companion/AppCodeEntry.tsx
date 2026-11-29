"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { tripAppEntryPath } from "@/lib/trip-app-entry";

export default function AppCodeEntry() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [busy, startNavigation] = useTransition();
  const [error, setError] = useState(false);

  function open(event: React.FormEvent) {
    event.preventDefault();
    const path = tripAppEntryPath(code);
    setError(!path);
    if (path) startNavigation(() => router.push(path));
  }

  return (
    <form onSubmit={open} className="flex flex-col gap-2">
      <label htmlFor="app-code" className="sr-only">
        Trip code or link
      </label>
      <input
        id="app-code"
        value={code}
        onChange={(e) => { setCode(e.target.value); setError(false); }}
        aria-invalid={error || undefined}
        aria-describedby={error ? "app-code-error" : undefined}
        maxLength={512}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="Paste your invitation link or trip code"
        className="min-h-[52px] w-full rounded-xl border border-slate-300 bg-white px-3 text-base text-[#15204A] outline-none focus:border-[#15204A]"
      />
      <button
        type="submit"
        disabled={busy || !code.trim()}
        className="flex min-h-[50px] items-center justify-center rounded-xl bg-[#15204A] px-4 text-base font-semibold text-white disabled:opacity-50"
      >
        {busy ? "Opening…" : "Open trip"}
      </button>
      {error && <p id="app-code-error" role="alert" className="w-full text-sm text-red-800">Enter a trip code or a White Glove invitation link.</p>}
    </form>
  );
}

