import Link from "next/link";
import CreateTripForm from "./create-trip-form";
import MotionHydrationSignal from "../../motion-hydration-signal";

export default function NewTripPage() {
  return (
    <main className="trip-create-page section-wrap">
      <Link className="trip-create-back" href="/trips"><span aria-hidden="true">←</span> Back to My Trips</Link>
      <header className="trip-create-heading">
        <p className="eyebrow">A little room to wander</p>
        <h1>Begin with <em>the feeling.</em></h1>
        <p>Give your trip a name, then shape each day with route stops, viewpoints, cafés and places you don’t want to miss.</p>
      </header>
      <CreateTripForm />
      <MotionHydrationSignal />
    </main>
  );
}
