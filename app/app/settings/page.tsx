import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import AccountSettings from "@/components/AccountSettings";
import AppUtilityHeader from "@/components/companion/AppUtilityHeader";
import { AppSignOut } from "@/components/companion/FamilyTripShell";
import { accountCookieName, getCurrentAccountSummary } from "@/lib/account-store";

export const metadata = { title: "Account settings", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AppSettingsPage() {
  const account = await getCurrentAccountSummary((await cookies()).get(accountCookieName())?.value);
  if (!account) redirect("/login?next=%2Fapp%2Fsettings");
  return <main className="min-h-dvh bg-[#f5f6f9] text-[#15204A]">
    <AppUtilityHeader title="Account settings" />
    <div className="mx-auto max-w-lg space-y-4 p-4">
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h1 className="mb-4 text-xl font-bold">Your details</h1>
        <AccountSettings initial={{ name: account.name, email: account.email, phone: account.phone, avatarMediaId: account.avatarMediaId }} />
      </section>
      <Link href="/privacy?app=1#account-deletion" className="flex min-h-12 items-center rounded-xl bg-white px-4 font-semibold">Privacy and account deletion ›</Link>
      <AppSignOut />
      <Link href="/app?enter=1" className="flex min-h-12 items-center justify-center font-semibold">All trips</Link>
    </div>
  </main>;
}
