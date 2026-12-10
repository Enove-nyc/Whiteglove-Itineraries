import { tripBarDates } from "@/lib/trip-bar";
import { SAMPLE_TRIP_CODE } from "@/data/sample-itinerary";
import { Icon } from "@/components/icons/Icon";
import { AppSignOut } from "@/components/companion/FamilyTripShell";
import { currentBrand } from "@/lib/site-brand";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AppCodeEntry from "@/components/companion/AppCodeEntry";
import ClientCodeMemory from "@/components/companion/ClientCodeMemory";
import TripCompanionCode from "@/components/companion/TripCompanionCode";
import { accountCookieName, getCurrentAccountSummary, getSharedItineraryByShareId, getSharedTraveler, getTrips, listTravelerInvites } from "@/lib/account-store";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const brand = await currentBrand();
  return pageMetadata({ title: brand === "itineraries" ? "Your trip companion — White Glove Itineraries" : "Your trip companion — White Glove Kosher Travel", description: "Your itinerary, personal travel wallet and trip group chat.", path: "/app", noIndex: true });
}

export default async function AppPage({ searchParams }: { searchParams: Promise<{ enter?: string }> }) {
  const params = await searchParams;
  const itineraries = (await currentBrand()) === "itineraries";
  const jar = await cookies();
  const account = await getCurrentAccountSummary(jar.get(accountCookieName())?.value);
  const remembered = jar.get("wg-app-path")?.value ?? "";
  const match = /^\/(i|t)\/([A-Za-z0-9_-]+)\/app$/.exec(remembered);
  const rememberedTrip = match && (match[1] === "t"
    ? await getSharedTraveler(match[2], account?.email)
    : await getSharedItineraryByShareId(match[2]));
  if (params.enter !== "1" && rememberedTrip) redirect(remembered);
  const invites = account && itineraries ? await listTravelerInvites(account.email) : [];
  const trips = account ? await getTrips(account.email) : [];
  return (
    <main className="min-h-dvh bg-[#f5f6f9] text-[#15204A]">
      <header className="border-b border-slate-200 bg-white pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex min-h-16 max-w-lg items-center gap-3 px-5">
          {/* App icon, not the marketing navigation. */}
          <div className="grid size-10 place-items-center rounded-xl bg-[#15204A] text-[#e8c985]"><Icon name="suitcase" className="size-6" /></div>
          <span className="min-w-0 flex-1 text-base font-bold">White Glove Itineraries</span>
          {account && <Link href="/app/settings" aria-label="Manage account" className="grid size-11 place-items-center rounded-full bg-slate-100"><Icon name="account" className="size-5" /></Link>}
        </div>
      </header>
      {remembered && !rememberedTrip && <ClientCodeMemory path={null} />}
      <div className="mx-auto max-w-lg space-y-5 px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-6">
        <div className={account ? "" : "rounded-2xl bg-[#15204A] p-5 text-white"}>
          <h1 className="text-3xl font-bold tracking-tight">{account ? "Your trips" : "Welcome"}</h1>
          <p className={account ? "mt-2 text-sm leading-relaxed text-slate-600" : "mt-2 text-sm leading-relaxed text-white/85"}>{account ? "Choose a trip to see your schedule, family chat and tickets." : "Your itinerary, family chat and tickets, together in one place."}</p>{!account && <div className="mt-4 grid grid-cols-3 gap-2">{([{name:"Itinerary",icon:"list"},{name:"Family chat",icon:"chat"},{name:"Tickets",icon:"wallet"}] as const).map(item=><div key={item.name} className="flex flex-col items-center gap-2 rounded-xl bg-white/10 p-3 text-center text-xs font-semibold"><Icon name={item.icon} className="size-6 text-[#e8c985]"/>{item.name}</div>)}</div>}
        </div>
        {!account && <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="text-lg font-bold">Find your trips</h2>
          <p className="text-sm text-slate-600">Sign in with the email that received your invitation.</p>
          <Link href="/login?next=%2Fapp%3Fenter%3D1" className="flex min-h-[52px] items-center justify-center rounded-xl bg-[#15204A] px-4 font-semibold text-white">Sign in</Link>
        </section>}
        {invites.length > 0 && <section aria-labelledby="invited-trips">
          <h2 id="invited-trips" className="mb-2 text-sm font-bold text-slate-600">Shared with you</h2>
          <ul className="space-y-2">{invites.map(({ shareId, title }) => <li key={shareId}><Link href={`/t/${encodeURIComponent(shareId)}/app`} prefetch={false} className="flex min-h-[76px] items-center gap-3 rounded-xl border border-slate-200 bg-white p-3"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#e9edf7]"><Icon name="suitcase" className="size-5" /></span><span className="min-w-0 flex-1 font-semibold">{title}</span><span aria-hidden="true" className="text-xl text-slate-500">›</span></Link></li>)}</ul>
        </section>}
        {account && trips.length > 0 && <section aria-label="Saved trips"><h2 className="mb-2 text-sm font-bold text-slate-600">Created by you</h2><ul className="space-y-2">{trips.map(trip => <li key={trip.id} className="rounded-xl border border-slate-200 bg-white p-4"><div className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#e9edf7]"><Icon name="suitcase" className="size-5"/></span><div className="min-w-0"><h3 className="font-semibold">{trip.name}</h3>{trip.startDate && <p className="mt-1 text-xs text-slate-600">{tripBarDates({startDate:trip.startDate,endDate:trip.endDate})}</p>}</div></div><TripCompanionCode tripId={trip.id} openDirectly /></li>)}</ul></section>}
        {account && !trips.length && !invites.length && <section className="rounded-xl border border-slate-200 bg-white p-4"><h2 className="font-semibold">No trips yet</h2><p className="mt-1 text-sm text-slate-600">Open an invitation below, or build a trip on the White Glove website.</p><Link href="/itinerary" className="mt-2 inline-flex min-h-11 items-center font-semibold">Start an itinerary ›</Link></section>}
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="text-lg font-bold">Have an invitation?</h2>
          <p className="text-sm text-slate-600">Paste your invitation link or enter a trip code.</p>
          <AppCodeEntry />
        </section>
        {itineraries && <Link href={`/i/${SAMPLE_TRIP_CODE}/app`} className="flex min-h-[58px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 font-semibold"><span className="flex items-center gap-3"><Icon name="map-pin" className="size-5" /> Explore a sample trip</span><span aria-hidden="true">›</span></Link>}
        {account && <AppSignOut />}
        {itineraries && process.env.NEXT_PUBLIC_ITINERARIES_PLAY_STORE_AVAILABLE === "1" && <a href="https://play.google.com/store/apps/details?id=com.whitegloveitineraries.family" className="inline-flex min-h-11 items-center text-sm font-semibold">Get it on Google Play</a>}
        <details className="rounded-xl bg-white px-4 text-sm text-slate-600"><summary className="min-h-12 cursor-pointer py-3 font-semibold">Help and about</summary><div className="divide-y divide-slate-100">{[["Contact support", "/contact?app=1"], ["Privacy policy", "/privacy?app=1"], ["Terms of use", "/terms?app=1"]].map(([label, href]) => <Link key={href} href={href} className="flex min-h-12 items-center justify-between">{label}<span aria-hidden="true">›</span></Link>)}</div></details>
      </div>
    </main>
  );
}
