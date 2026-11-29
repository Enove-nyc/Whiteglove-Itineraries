import { noteShareOpened } from "@/lib/share-open-recorder";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { readSessionEmail, accountCookieName } from "@/lib/account-store";
import CompanionApp from "@/components/companion/CompanionApp";
import ClientCodeMemory from "@/components/companion/ClientCodeMemory";
import { getSharedItineraryByShareId, getTripAlerts } from "@/lib/account-store";
import { emptyItinerary } from "@/data/itinerary";
import { SAMPLE_ITINERARY, SAMPLE_TRIP_CODE } from "@/data/sample-itinerary";
import { buildCompanionFromItinerary } from "@/lib/companion-build";
import { pageMetadata } from "@/lib/seo";
import { currentBrand } from "@/lib/site-brand";

export async function generateMetadata() {
  const brand = await currentBrand();
  return pageMetadata({ title: brand === "itineraries" ? "Your trip — White Glove Itineraries" : "Your trip — White Glove Kosher Travel", description: "Your itinerary, personal travel wallet and trip group chat.", path: "/i", noIndex: true });
}
export const dynamic = "force-dynamic";

// A code is already a read credential for this exact shared itinerary.
// Viewing that itinerary in its companion needs no advisor or subscription.
export default async function SharedAppPage({ params }: { params: Promise<{ shareId: string }> }) {
  const { shareId } = await params;
  if (shareId === SAMPLE_TRIP_CODE) return sampleApp();
  const accountSignedIn = Boolean(readSessionEmail((await cookies()).get(accountCookieName())?.value));
  const shared = await getSharedItineraryByShareId(shareId);
  if (!shared) redirect(`/i/${encodeURIComponent(shareId)}`);
  await noteShareOpened(shareId, shared.ownerEmail);
  const trip = await buildCompanionFromItinerary({ ...emptyItinerary(), ...shared.itinerary }, {
    today: new Date().toISOString().slice(0, 10),
    kosher: (await currentBrand()) === "kosher",
  });
  if (!trip) redirect(`/i/${encodeURIComponent(shareId)}`);
  if (shared.tripId) trip.liveAlerts = await getTripAlerts(shared.ownerEmail, shared.tripId).catch(() => []);
  return <main>
    <ClientCodeMemory path={`/i/${shareId}/app`} />
    <CompanionApp trip={trip} accountSignedIn={accountSignedIn} travelerGroupCode={shareId} personalWalletKey={`trip:${shareId}`} />
  </main>;
}

async function sampleApp() {
  const brand = await currentBrand();
  const trip = await buildCompanionFromItinerary(SAMPLE_ITINERARY, {
    today: SAMPLE_ITINERARY.startDate,
    tripName: SAMPLE_ITINERARY.title,
    kosher: brand !== "itineraries",
  }).catch(() => null);
  if (!trip) redirect("/sample-itinerary");
  const outbound = trip.walletGroups.flatMap(group => group.rows).find(row => row.id === "sample-out");
  if (outbound) outbound.attachments = [{ id: "lake-como-demo-pass", kind: "boarding-pass", name: "Sample boarding pass", bytes: 0, contentType: "image/svg+xml", addedAt: "2026-01-01T00:00:00Z", sampleUrl: "/samples/lake-como-boarding-pass.svg" }];

  return (
    <main>
      <CompanionApp trip={trip} travelerPreview />
    </main>
  );
}

