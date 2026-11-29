import Link from "next/link";
import { describeProblem, googleConfig } from "@/lib/google-signin";
import Footer from "@/components/Footer";
import LoginForm from "@/components/LoginForm";
import { smsConfigured } from "@/lib/sms";
import Navbar from "@/components/Navbar";
import { pageMetadata } from "@/lib/seo";
import { currentBrand } from "@/lib/site-brand";

// Noindexed: a sign-in form is of no use in a search result, and having one
// rank for the brand name puts a login page where the homepage should be.
// Brand-aware: signing in on whitegloveitineraries.com must not read "Sign in
// to White Glove Kosher Travel" in the tab — the one line most likely to make
// somebody think the site itself had changed under them.
export async function generateMetadata() {
  const itineraries = (await currentBrand()) === "itineraries";
  return pageMetadata({
    title: itineraries ? "Sign in to White Glove Itineraries" : "Sign in to White Glove Kosher Travel",
    description: "Sign in to keep your route, saved destinations and itineraries on every device.",
    path: "/login",
    noIndex: true,
  });
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; google?: string; googleSays?: string }> }) {
  const { next, google, googleSays } = await searchParams;
  // Only a path on this site. A full URL here would turn the sign-in page into
  // an open redirect somebody could point anywhere. And never back to the sign-in
  // pages themselves: once signed in, /login sends you to `next`, so next=/login
  // (which the header's sign-in control produces when you are already on /login)
  // would replace /login with /login and strand you there instead of at your
  // account.
  const backPath = next?.split("?")[0].replace(/\/+$/, "") || "";
  const back =
    next && next.startsWith("/") && !next.startsWith("//") && backPath !== "/login" && backPath !== "/access"
      ? next
      : undefined;
  // The itineraries app bounces an unauthenticated advisor here, so login is
  // part of the app's own flow — give it app chrome (no marketing dropdowns,
  // logo back into the app) so it isn't a one-tap exit to marketing. Kosher is
  // unaffected. The logo follows where they were headed.
  const itineraries = (await currentBrand()) === "itineraries";
  const travelerLogin = itineraries && (backPath.startsWith("/app") || /^\/(i|t)\/[^/]+\/app$/.test(backPath));
  const appHome = backPath.startsWith("/advisor") ? "/advisor" : "/app";
  return (
    <main className="flex min-h-screen flex-col bg-[var(--cream)]">
      {travelerLogin ? <header className="border-b border-slate-200 bg-white px-4 pt-[env(safe-area-inset-top)]"><div className="mx-auto flex min-h-16 max-w-lg items-center gap-3"><Link href="/app?enter=1" className="min-h-11 content-center text-sm font-semibold">‹ Trips</Link><span className="flex-1 text-center text-base font-bold">White Glove Itineraries</span><span className="w-14" /></div></header> : <Navbar minimal={itineraries} homeHref={itineraries ? appHome : undefined} />}
      {/*
        THE FORM COMES FIRST, and on a phone that is the whole point.
        Side by side on a wide screen the order does not matter — the pitch is
        on the left and the form is beside it, both in view. Stacked on a phone
        it mattered a great deal: the pitch is a headline, a paragraph and
        three more lines, so the first field of the actual sign-in sat 1150px
        down a 720px screen. Somebody arriving to sign in saw an advertisement
        for signing in and no way to do it, and had to scroll a screen and a
        half on faith to find out there was a form at all.

        So the form is first in the markup — which is the reading order, the
        tab order and the order a screen reader announces — and `lg:col-start`
        puts the pitch back on the left on a wide screen, where the two-column
        layout is unchanged.
      */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div className={travelerLogin ? "rounded-2xl border border-slate-200 bg-white p-5" : "wg-card border border-[var(--gold-light)] bg-[#FAF8F3] p-6 sm:p-10 lg:col-start-2 lg:row-start-1"}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold-ink)]">Log in</p>
          <h1 id="login-title" className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-tight text-[var(--navy)] sm:text-4xl">Your personal travel book.</h1>
          <p className="mt-2 text-sm text-stone-600">Log in to your account to keep your trip together on every device.</p>
          <LoginForm
            initialMode="login"
            phoneSignupAvailable={smsConfigured()}
            next={back}
            googleAvailable={Boolean(googleConfig({ GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET }))}
            // Two ways this can come back: a short code for the things that go
            // wrong in the flow, and a sentence for the things worth saying in
            // full — above all "Google has not verified that address".
            googleProblem={googleSays?.slice(0, 300) || describeProblem(google) || undefined}
          />
        </div>
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--gold-ink)]">Your White Glove account</p>
          {/* h2, not a second h1. The page has one heading — the sign-in box's
              "Your personal travel book.", which the form is labelled by. This
              column is the pitch beside it; two h1s gave the page two titles
              and made a screen reader announce a second start of document. */}
          <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--navy)] sm:text-5xl lg:text-6xl">Keep every journey in one place.</h2>
          {/* "Save kevarim" is the guide's promise, and this page is the front
              door of a general-travel product on the other domain. */}
          <p className="mt-7 max-w-xl text-lg leading-8 text-stone-600">
            {itineraries
              ? "Save the places you like, keep your travel notes together, and return to a trip you are part-way through whenever you are ready."
              : "Save kevarim, keep your travel notes together, and return to a personalized itinerary whenever you are ready to plan."}
          </p>
          <div className="mt-10 space-y-4 border-t border-[var(--gold-light)] pt-7 text-stone-700">
            <p>Save destinations and map links.</p>
            <p>Keep hotel, driver, and food notes in one private place.</p>
            <p>Build a trip without starting from scratch each time.</p>
          </div>
        </div>
      </section>
      {!travelerLogin && <Footer minimal={itineraries} />}
    </main>
  );
}

