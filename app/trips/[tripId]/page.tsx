import Link from "next/link";
import { notFound } from "next/navigation";
import TripBuilderDemo from "./trip-builder-demo";
import MotionHydrationSignal from "../../motion-hydration-signal";

export default async function TripBuilderPage({ params }: { params: Promise<{ tripId: string }> }) {
  const { tripId } = await params;
  if (tripId !== "example-kasar") notFound();

  return (
    <main className="trip-builder-page section-wrap">
      <Link className="trip-create-back" href="/trips"><span aria-hidden="true">←</span> Back to My Trips</Link>
      <header className="trip-builder-heading">
        <p className="eyebrow">A sample plan to make your own</p>
        <h1>A few slow days <em>in Kasar.</em></h1>
        <p>Shape a little mountain escape, one day and one good pause at a time.</p>
      </header>
      <div className="trip-builder-demo-banner" role="note">
        <span aria-hidden="true">✳</span><p><strong>Example itinerary · not a saved trip</strong><br />This is shared demo content. Changes stay in this browser session and disappear when you leave.</p>
      </div>
      <TripBuilderDemo />
      <MotionHydrationSignal />
    </main>
  );
}
