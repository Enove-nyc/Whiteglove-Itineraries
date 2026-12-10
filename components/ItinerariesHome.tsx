import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Icon, type IconName } from "@/components/icons/Icon";

const starts: { title: string; body: string; href: string; icon: IconName; label: string }[] = [
  { title: "Build from scratch", body: "Name your trip, choose dates and add your plans as you go.", href: "/itinerary", icon: "list", label: "Create itinerary" },
  { title: "Import a booking", body: "Already booked something? Bring in the details from your confirmation.", href: "/itinerary?start=import", icon: "paperclip", label: "Import booking" },
  { title: "Use a template", body: "Start with a day-by-day plan and customize it for your own trip.", href: "/itinerary?start=sample", icon: "map-pin", label: "Explore templates" },
];

export default function ItinerariesHome() {
  return <main className="wg-itineraries-home min-h-screen bg-[#faf9f6] text-[#15204A]">
    <Navbar brand="itineraries" />
    <section className="mx-auto grid max-w-7xl gap-5 px-5 pt-7 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-12 lg:py-12">
      <div>
        <p className="mb-4 inline-flex rounded-full border border-[#ded7c9] bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-[#795a26]">Your travel plans, together</p>
        <h1 className="max-w-xl font-[family-name:var(--font-display)] text-[clamp(2.2rem,5vw,4.5rem)] font-semibold leading-[1.04] tracking-tight text-[#15204A]">Plan a trip worth remembering.</h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">Bring flights, hotels and daily plans into one itinerary. Share it with your family and take it along on your phone.</p>
        <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
          <Link href="/itinerary" className="inline-flex min-h-[50px] items-center justify-center rounded-xl bg-[#15204A] px-3 text-center text-sm font-semibold text-white sm:px-5 sm:text-base">Start an itinerary <span aria-hidden="true" className="ml-2 hidden sm:inline">→</span></Link>
          <Link href="/sample-itinerary" className="inline-flex min-h-[50px] items-center rounded-xl border border-slate-300 bg-white px-3 text-center text-sm font-semibold sm:px-5 sm:text-base">See a finished trip</Link>
        </div>
        <p className="mt-3 flex items-center gap-2 text-sm text-slate-600"><Icon name="check" className="size-4 text-[#795a26]" /> No account needed to start</p>
      </div>
      <div className="relative hidden min-h-[365px] overflow-hidden rounded-[28px] bg-[#15204A] lg:block">
        <Image src="/photos/home-lake-como.webp" alt="Historic waterfront villas on Lake Como, Italy" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#102039]/65 via-transparent to-transparent"/>
        <Link href="/i/12345678/app" className="absolute bottom-7 right-7 w-[265px] rounded-2xl border border-white/40 bg-white p-4 shadow-2xl">
          <div className="flex items-center justify-between"><span className="text-xs font-bold text-[#795a26]">TRIP PREVIEW</span><Icon name="suitcase" className="size-5"/></div>
          <p className="mt-2 text-xl font-bold">Lake Como</p><p className="mt-1 text-xs text-slate-600">8 days · Family trip</p>
          <div className="mt-3 space-y-2">{([{ icon: "plane", title: "Flight to Milan" }, { icon: "bed", title: "Stay in Bellagio" }, { icon: "map-pin", title: "Explore the lake" }] as {icon:IconName;title:string}[]).map(x=><div key={x.title} className="flex items-center gap-2 rounded-lg bg-[#f2f4f8] p-2.5 text-sm font-semibold"><Icon name={x.icon} className="size-4"/>{x.title}</div>)}</div>
          <p className="mt-3 text-xs font-semibold">Open the traveler app →</p>
        </Link>
        <div className="absolute bottom-3 left-4 text-[10px] text-white"><a href="https://commons.wikimedia.org/wiki/File:Bellagio,_Lake_Como,_Italy_(51180622244).jpg" target="_blank" rel="noreferrer">Ray in Manila</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a></div>
      </div>
    </section>
    <section id="search" aria-labelledby="booking-heading" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-6 sm:px-8 lg:pt-0">
      <div className="rounded-2xl border border-[#e2dfd8] bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-3 flex items-baseline justify-between gap-3"><div><h2 id="booking-heading" className="text-xl font-bold">Find your travel</h2><p className="mt-1 text-sm text-slate-600">Search booking partners, then add reservations to your trip.</p></div></div>
        <Link href="/book" className="inline-flex min-h-12 items-center rounded-xl bg-[#15204A] px-5 font-semibold text-white">Search flights, stays and cars →</Link>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-5 pt-6 sm:px-8 lg:hidden"><div className="relative flex min-h-40 items-end overflow-hidden rounded-2xl bg-[#15204A] p-4 text-white"><Image src="/photos/home-lake-como.webp" alt="Lake Como waterfront" fill sizes="100vw" className="object-cover"/><div className="absolute inset-0 bg-gradient-to-r from-[#15204A]/90 to-transparent"/><Link href="/i/12345678/app" className="relative flex min-h-12 flex-col justify-center"><span className="text-xs font-bold text-[#ead5a5]">Sample trip</span><span className="mt-1 text-xl font-bold">Lake Como, Italy</span><span className="mt-1 text-sm font-semibold">Explore the traveler app →</span></Link><p className="absolute right-2 top-2 rounded bg-black/60 px-2 py-1 text-[10px]"><a href="https://commons.wikimedia.org/wiki/File:Bellagio,_Lake_Como,_Italy_(51180622244).jpg" target="_blank" rel="noreferrer">Ray in Manila</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a></p></div></section>
    <section aria-labelledby="start-heading" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
      <h2 id="start-heading" className="font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">Start wherever you are.</h2>
      <p className="mt-2 max-w-3xl text-sm text-slate-600">Guest drafts stay in your current browser. Sign in when you want to save, sync, or invite your travelers.</p>
      <div className="mt-6 grid gap-3 md:grid-cols-3">{starts.map(x=><Link key={x.href} href={x.href} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#b99a62] hover:shadow-md"><span className="grid size-11 place-items-center rounded-xl bg-[#eef0f6]"><Icon name={x.icon} className="size-6"/></span><h3 className="mt-4 text-lg font-bold">{x.title}</h3><p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{x.body}</p><span className="mt-4 font-semibold">{x.label} <span aria-hidden="true">→</span></span></Link>)}</div>
    </section>
    <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-2 lg:items-center">
      <div className="rounded-2xl bg-[#e9edf5] p-5 sm:p-8"><Link href="/i/12345678/app" aria-label="Explore the Lake Como companion app" className="mx-auto block max-w-[320px] overflow-hidden rounded-[24px] border-[5px] border-[#15204A] bg-white shadow-lg"><div className="flex items-center justify-between border-b border-slate-200 p-3"><span className="text-xs font-semibold">‹ Trips</span><span className="font-bold">Itinerary</span><Icon name="account" className="size-5"/></div><div className="space-y-2 bg-[#f5f6f9] p-3"><div className="rounded-xl bg-[#15204A] p-3 text-white"><p className="text-xs text-[#e8c985]">SAMPLE TRIP</p><p className="mt-1 font-bold">Lake Como · 8 days</p></div><p className="text-sm font-bold">Sunday 13 June</p><div className="flex gap-2 rounded-xl bg-white p-3"><Icon name="plane" className="mt-1 size-5 shrink-0"/><div><p className="text-xs text-slate-600">18:30</p><p className="text-sm font-semibold">New York → Milan</p><p className="mt-1 text-xs font-semibold underline">Open boarding pass</p></div></div></div><div className="grid grid-cols-4 border-t border-slate-200 p-2">{([{label:"Itinerary",icon:"list"},{label:"Chat",icon:"chat"},{label:"Wallet",icon:"wallet"},{label:"Updates",icon:"flag"}] as const).map(t=><span key={t.label} className="flex flex-col items-center gap-1 text-[10px] font-semibold"><Icon name={t.icon} className="size-5"/>{t.label}</span>)}</div></Link></div>
      <div><p className="text-xs font-bold uppercase tracking-widest text-[#795a26]">Ready to travel</p><h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">Your trip goes with you.</h2><p className="mt-3 leading-relaxed text-slate-600">The traveler app keeps the schedule, family chat, wallet and updates close at hand. Invite your travelers after saving your itinerary.</p><div className="mt-5 flex flex-wrap gap-3"><Link href="/i/12345678/app" className="inline-flex min-h-12 items-center rounded-xl bg-[#15204A] px-5 font-semibold text-white">Try the app demo</Link><Link href="/app?enter=1" className="inline-flex min-h-12 items-center rounded-xl border border-slate-300 bg-white px-5 font-semibold">Open my trips</Link></div></div>
    </section>
    <Footer brand="itineraries"/>
  </main>;
}
