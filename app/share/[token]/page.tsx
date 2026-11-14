import Link from "next/link";
import { notFound } from "next/navigation";
import SharedTripPreview from "./shared-trip-preview";
import MotionHydrationSignal from "../../motion-hydration-signal";

export default async function SharedTripPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  // This fixed slug selects public demo content; it is not a share token or an authorization check.
  if (token !== "example-kasar") notFound();

  return (
    <main className="shared-trip-page section-wrap">
      <Link className="trip-create-back" href="/trips"><span aria-hidden="true">←</span> Back to My Trips</Link>
      <SharedTripPreview />
      <MotionHydrationSignal />
    </main>
  );
}
