"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Icon, type IconName } from "@/components/icons/Icon";
import type { CompanionDay, CompanionItem } from "@/data/companion-demo";
import { forgetOfflineData } from "@/lib/offline-forget";
import { forgetSignedIn } from "@/lib/use-signed-in";

export type FamilyScreen = "home" | "day" | "activity" | "chat" | "messages" | "alerts" | "wallet" | "profile" | "pay";

const destinations: { screen: FamilyScreen; name: string; icon: IconName }[] = [
  { screen: "home", name: "Itinerary", icon: "list" },
  { screen: "messages", name: "Chat", icon: "chat" },
  { screen: "wallet", name: "Wallet", icon: "wallet" },
  { screen: "alerts", name: "Updates", icon: "flag" },
];

export function FamilyTripShell({ screen, title, tripTitle, preview, offline, unread, updates, go, back, scrollRef, children, notice, hideTabs }: {
  screen: FamilyScreen; title: string; tripTitle: string; preview: boolean; offline: boolean; unread: boolean; updates: boolean;
  go: (screen: FamilyScreen) => void; back: () => void; scrollRef?: RefObject<HTMLDivElement | null>; children: ReactNode; notice?: ReactNode; hideTabs?: boolean;
}) {
  const nested = ["day", "activity", "profile", "pay"].includes(screen);
  const active = ["day", "activity"].includes(screen) ? "home" : screen === "chat" ? "messages" : screen;
  return <div className="wg-family-shell flex h-dvh min-h-0 flex-col overflow-hidden bg-[#f5f6f9] font-sans text-[#15204A]">
    <header className="shrink-0 border-b border-slate-200 bg-white pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex min-h-16 w-full max-w-3xl items-center gap-2 px-3">
        {nested ? <button type="button" onClick={back} aria-label="Back" className="flex min-h-12 shrink-0 items-center gap-1 rounded-xl px-2 text-sm font-semibold hover:bg-slate-100"><span aria-hidden="true" className="text-2xl leading-none">‹</span> Back</button> : <Link href="/app?enter=1" prefetch={false} aria-label="All trips" className="flex min-h-12 shrink-0 items-center gap-1 rounded-xl px-2 text-sm font-semibold hover:bg-slate-100"><span aria-hidden="true" className="text-2xl leading-none">‹</span> Trips</Link>}
        <div className="min-w-0 flex-1 text-center">
          <h1 className="truncate text-lg font-bold leading-tight">{screen === "home" ? "Itinerary" : screen === "wallet" ? "Wallet" : screen === "messages" ? "Family chat" : screen === "profile" ? "Account" : screen === "alerts" ? "Updates" : title}</h1>
          {screen !== "home" && screen !== "profile" && <p className="block truncate text-xs text-slate-600">{tripTitle}</p>}
        </div>
        {screen !== "profile" ? <button type="button" onClick={() => go("profile")} aria-label="Account and settings" className="grid size-12 shrink-0 place-items-center rounded-full hover:bg-slate-100"><span className="grid size-9 place-items-center rounded-full bg-[#e9edf7]"><Icon name="account" className="size-5" /></span></button> : <span className="size-12 shrink-0" />}
      </div>
      {preview && <p className="border-t border-slate-100 bg-[#f9f4e8] px-4 py-1.5 text-center text-xs font-medium text-[#6B4A1C]">Sample trip · Nothing is booked</p>}
      {!preview && notice}
      {offline && <p role="status" className="bg-amber-50 px-4 py-2 text-center text-xs font-medium text-amber-900">Offline · Showing your last saved trip</p>}
    </header>
    <div ref={scrollRef} className={screen === "messages" ? "wg-scroll flex min-h-0 flex-1 flex-col overflow-hidden" : "wg-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain"}>
      <div className={screen === "messages" ? "mx-auto flex h-full min-h-0 w-full max-w-3xl flex-col" : "mx-auto w-full max-w-3xl"}>{children}</div>
    </div>
    {!hideTabs && <nav aria-label="Trip navigation" className="shrink-0 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto grid max-w-3xl grid-cols-4">
      {destinations.map(({screen: destination, name, icon}) => {
        const selected = active === destination;
        const badge = destination === "messages" ? unread : destination === "alerts" && updates;
        return <button key={destination} type="button" onClick={() => go(destination)} aria-current={selected ? "page" : undefined} aria-label={badge ? name + " (unread)" : undefined} className={`relative flex min-h-[64px] flex-col items-center justify-center gap-1 px-2 py-2 text-[12px] ${selected ? "font-bold text-[#15204A]" : "font-medium text-slate-600"}`}>
          <span className={`relative grid h-8 w-14 place-items-center rounded-full ${selected ? "bg-[#e5eaf5]" : ""}`}><Icon name={icon} className="size-[22px]" strokeWidth={selected ? 2.2 : 1.8} />{badge && <span className="absolute right-2 top-0 size-2.5 rounded-full border-2 border-white bg-[#b13f38]" />}</span>{name}
        </button>;
      })}
      </div>
    </nav>}
  </div>;
}

const eventIcon = (item: CompanionItem): IconName => item.event?.kind === "flight" ? "plane" : item.event?.kind === "lodging" ? "bed" : item.kind === "travel" ? "route" : item.kind === "meal" ? "map-pin" : item.kind === "sight" ? "map-pin" : "list";

export function FamilySchedule({ title, dates, days, selected, today, isToday, items, next, current, timeZone, finished, preview, select, open, actions, extras }: {
  title: string; dates: string; days: CompanionDay[]; selected: number; today: number; isToday: boolean; items: CompanionItem[];
  next: number | null; current: number | null; timeZone?: string; finished?: boolean; preview: boolean;
  select: (day: number) => void; open: (day: number, item: number) => void; actions: (item: CompanionItem) => ReactNode; extras?: ReactNode;
}) {
  const day = days[selected] ?? days[0];
  const [showEarlier, setShowEarlier] = useState(false);
  const visibleFrom = isToday ? Math.max(0, current ?? next ?? 0) : 0;
  const dayStrip = useRef<HTMLDivElement>(null);
  useEffect(() => { const selectedDay = dayStrip.current?.children[selected] as HTMLElement | undefined; if (selectedDay && dayStrip.current) dayStrip.current.scrollLeft = Math.max(0, selectedDay.offsetLeft - 8); }, [selected]);
  return <div className="space-y-4 px-4 pb-6 pt-4">
    <section className="rounded-2xl bg-[#15204A] p-4 text-white">
      <div className="flex items-start gap-3">
        <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10"><Icon name="suitcase" className="size-6 text-[#e8c985]" /></div>
        <div className="min-w-0"><h2 className="text-xl font-bold leading-snug [overflow-wrap:anywhere]">{title}</h2><p className="mt-1 text-sm text-white/85">{dates}{finished ? " · Trip finished" : ""}</p></div>
      </div>
    </section>
    <section aria-label="Choose a day">
      <div className="mb-2 flex items-center justify-between gap-2"><h2 className="text-base font-bold">Schedule</h2><label className="ml-auto"><span className="sr-only">All days</span><select aria-label="All days" value={selected} onChange={e => select(Number(e.target.value))} className="min-h-11 max-w-[110px] rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold"><option value={selected}>All days</option>{days.map((d,i) => i !== selected ? <option key={i} value={i}>{d.name}</option> : null)}</select></label><button type="button" onClick={() => select(today)} className="min-h-11 rounded-xl px-3 text-sm font-semibold text-[#15204A] hover:bg-slate-200">{preview || finished || !days[today]?.today ? "First day" : "Today"}</button></div>
      <div ref={dayStrip} className="relative flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
        {days.map((d, i) => <button key={d.date ?? i} type="button" aria-label={d.name} aria-pressed={i === selected} onClick={() => select(i)} className={`flex min-h-[68px] min-w-[60px] shrink-0 flex-col items-center justify-center gap-1 rounded-xl border px-2 ${i === selected ? "border-[#15204A] bg-[#15204A] text-white" : "border-slate-200 bg-white text-[#15204A]"}`}><span className="text-xs font-medium">{d.dow}</span><span className="text-xl font-bold leading-none">{d.dom}</span>{i === today && !preview && !finished && <span className="size-1.5 rounded-full bg-[#C6A15B]" />}</button>)}
      </div>
    </section>
    <section aria-label="Daily itinerary">
      <div className="mb-3 flex items-center justify-between gap-2"><div><h2 className="text-lg font-bold">{isToday ? "Today · " : ""}{day.name}</h2><p className="mt-1 text-sm text-slate-600">Day {selected + 1} of {days.length}{timeZone ? " · " + timeZone.replaceAll("_", " ") : ""}</p></div><div className="flex shrink-0 gap-1"><button type="button" aria-label="Previous day" disabled={selected===0} onClick={()=>select(selected-1)} className="grid size-11 place-items-center rounded-xl border border-slate-200 bg-white text-xl disabled:opacity-40">‹</button><button type="button" aria-label="Next day" disabled={selected===days.length-1} onClick={()=>select(selected+1)} className="grid size-11 place-items-center rounded-xl border border-slate-200 bg-white text-xl disabled:opacity-40">›</button></div></div>
      {day.guideNote && <p className="mb-3 rounded-xl border border-slate-200 bg-white p-3 text-sm leading-relaxed">{day.guideNote}</p>}
      {day.shabbosNote && <p className="mb-3 rounded-xl border border-slate-200 bg-white p-3 text-sm leading-relaxed">{day.shabbosNote}</p>}
      <div className="space-y-2">
        {visibleFrom > 0 && <button type="button" aria-expanded={showEarlier} onClick={() => setShowEarlier(value => !value)} className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-left text-sm font-semibold">{showEarlier ? "Hide earlier events" : "Earlier today · " + visibleFrom}<span className="float-right" aria-hidden="true">{showEarlier ? "−" : "+"}</span></button>}
        {items.map((item, i) => {
          if (!showEarlier && i < visibleFrom) return null;
          const status = isToday && i === current ? "Happening now" : isToday && i === next ? "Next up" : "";
          const links = actions(item);
          return <article key={item.event?.id ?? i} className={`overflow-hidden rounded-xl border bg-white ${status ? "border-[#C6A15B]" : "border-slate-200"}`}>
            <button type="button" onClick={() => open(selected, i)} className="flex min-h-[86px] w-full items-start gap-3 p-3.5 text-left hover:bg-slate-50">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#edf0f7]"><Icon name={eventIcon(item)} className="size-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-slate-600">{item.time || "Anytime"}{status && <span className="rounded-full bg-[#f6eddb] px-2 py-0.5 text-[#6B4A1C]">{status}</span>}</span>
                <span className="mt-1 block text-[15px] font-bold leading-snug">{item.title}</span>{item.place && <span className="mt-1 block text-sm leading-snug text-slate-600">{item.place}</span>}
              </span><span aria-hidden="true" className="self-center text-xl text-slate-500">›</span>
            </button>
            {links && <div className="border-t border-slate-100 px-4 py-1.5">{links}</div>}
          </article>;
        })}
        {!items.length && <p className="rounded-xl bg-white p-5 text-sm text-slate-600">Nothing scheduled for this day.</p>}
      </div>
    </section>
    {extras}
  </div>;
}

export function AppSignOut() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function signOut() {
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/account/logout", { method: "POST" });
      if (!response.ok) throw new Error();
      forgetSignedIn();
      await forgetOfflineData();
      document.cookie = "wg-app-path=; path=/; max-age=0; SameSite=Lax";
      window.location.replace("/app?enter=1");
    } catch { setError("Could not sign out. Check your connection and try again."); setBusy(false); }
  }
  return <><button type="button" onClick={() => void signOut()} disabled={busy} className="flex min-h-12 w-full items-center justify-center rounded-xl border border-red-200 bg-white px-4 font-semibold text-red-800 disabled:opacity-50">{busy ? "Signing out…" : "Sign out"}</button>{error && <p role="alert" className="text-sm text-red-800">{error}</p>}</>;
}

export function FamilyAccount({ name, preview, signedIn, onWallet, onUpdates, onAssistant }: {
  name?: string; preview: boolean; signedIn: boolean; onWallet: () => void; onUpdates: () => void; onAssistant?: () => void;
}) {
  const row = "flex min-h-14 w-full items-center justify-between gap-4 px-4 text-left text-sm font-semibold";
  return <div className="space-y-5 p-4">
    <section className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4"><span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#e9edf7]"><Icon name="account" className="size-6" /></span><div><h2 className="font-bold">{preview ? "Sample traveler" : name || "Your account"}</h2><p className="text-sm text-slate-600">{preview ? "Explore the companion" : signedIn ? "Signed in" : "Viewing a shared trip"}</p></div></section>
    <div><h2 className="mb-2 text-sm font-bold text-slate-600">Trip settings</h2><div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <Link href="/app?enter=1" className={row}>All trips <span aria-hidden="true">›</span></Link>
      <button onClick={onUpdates} className={row}>Notifications and updates <span aria-hidden="true">›</span></button>
      <button onClick={onWallet} className={row}>Offline tickets <span aria-hidden="true">›</span></button>
      {onAssistant && <button onClick={onAssistant} className={row}>Travel assistant <span aria-hidden="true">›</span></button>}
    </div></div>
    <div><h2 className="mb-2 text-sm font-bold text-slate-600">Help and about</h2><div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <Link href="/contact?app=1" className={row}>Contact support <span aria-hidden="true">›</span></Link>
      <Link href="/privacy?app=1" className={row}>Privacy policy <span aria-hidden="true">›</span></Link>
      <Link href="/terms?app=1" className={row}>Terms of use <span aria-hidden="true">›</span></Link>
      {signedIn && <Link href="/app/settings" className={row}>Manage account <span aria-hidden="true">›</span></Link>}
    </div></div>
    {signedIn ? <AppSignOut /> : <Link href="/login?next=%2Fapp%3Fenter%3D1" className="flex min-h-12 items-center justify-center rounded-xl bg-[#15204A] font-semibold text-white">Sign in</Link>}
    <p className="text-xs leading-relaxed text-slate-600">Saved tickets are cleared when you sign out. Exported files remain on your device.</p>
  </div>;
}
