import Image from "next/image";
import Link from "next/link";
import MotionHydrationSignal from "../motion-hydration-signal";

type ExampleTrip = {
  title: string;
  destination: string;
  description: string;
  duration: string;
  stopCount: string;
  image: string;
  imageAlt: string;
  destinationHref: string;
};

// Fixed visual examples only; this is not the production Trip data model.
const exampleTrips: ExampleTrip[] = [
  {
    title: "A few slow days in Kasar",
    destination: "Kasar · Uttarakhand",
    description: "Village paths, a quiet view, and a little room for the day to wander.",
    duration: "3 days · sample",
    stopCount: "3 example stops",
    image: "/images/kasar.jpg",
    imageAlt: "Mountain landscape near Kasar",
    destinationHref: "/destinations/kasar",
  },
  {
    title: "High mountain mornings",
    destination: "Munsyari · Uttarakhand",
    description: "A few unhurried starts with wide Himalayan views along the way.",
    duration: "4 days · sample",
    stopCount: "4 example stops",
    image: "/images/munsyari.jpg",
    imageAlt: "Mountain landscape near Munsyari",
    destinationHref: "/destinations/munsyari",
  },
  {
    title: "Cedar shade and cloud paths",
    destination: "Jibhi + Sojha · Himachal Pradesh",
    description: "A gentle loop between riverside pauses and the quieter hills above.",
    duration: "3 days · sample",
    stopCount: "4 example stops",
    image: "/images/jibhi.jpg",
    imageAlt: "Mountain landscape near Jibhi",
    destinationHref: "/destinations/jibhi",
  },
];

export default function MyTripsPage() {
  return (
    <main className="trips-page">
      <section className="trips-intro section-wrap" aria-labelledby="trips-title">
        <div className="trips-intro-copy">
          <p className="eyebrow">Your own little travel shelf</p>
          <h1 id="trips-title">Trips to look<br /><em>forward to.</em></h1>
          <p>Gather the places that speak to you and shape them into a trip, one thoughtful stop at a time.</p>
        </div>
        <div className="trips-intro-action">
          <span className="trips-private-note"><span aria-hidden="true">◇</span> Your real trips will stay private</span>
          <Link className="trips-create-button" href="/trips/new" aria-describedby="trips-create-note">
            <span>Create a trip</span><span aria-hidden="true">＋</span>
          </Link>
          <small id="trips-create-note">Make a trip preview now. Sign-in and private saving come later.</small>
        </div>
      </section>

      <aside className="trips-demo-notice" role="note" aria-label="Demo data notice">
        <span className="trips-demo-icon" aria-hidden="true">✳</span>
        <div><strong>A visual preview, for now.</strong><p>These example itineraries are not anyone’s saved trips. Nothing here is created, stored, or shared.</p></div>
        <span className="trips-demo-tag">DEMO DATA</span>
      </aside>

      <section className="trips-collection section-wrap" aria-labelledby="trip-examples-title">
        <div className="trips-section-heading">
          <div><p className="eyebrow">A few ways to begin</p><h2 id="trip-examples-title">Example trip shelves</h2></div>
          <span className="trips-example-count">03 <span>sample plans</span></span>
        </div>

        <div className="trips-card-grid">
          {exampleTrips.map((trip, index) => (
            <article className="trip-preview-card" key={trip.title} data-scroll-reveal={index === 1 ? "depth" : "row"}>
              <div className="trip-preview-cover">
                <Image src={trip.image} alt={trip.imageAlt} fill sizes="(max-width: 680px) 100vw, (max-width: 1023px) 50vw, 33vw" />
                <div className="trip-preview-shade" aria-hidden="true" />
                <span className="trip-preview-badge">Example itinerary</span>
                <span className="trip-preview-duration">{trip.duration}</span>
              </div>
              <div className="trip-preview-body">
                <p className="trip-preview-destination">{trip.destination}</p>
                <h3>{trip.title}</h3>
                <p className="trip-preview-description">{trip.description}</p>
                <div className="trip-preview-meta"><span>{trip.stopCount}</span><span>Not saved</span></div>
                <Link className="trip-preview-link" href={trip.destinationHref}>
                  <span>Explore this destination</span><span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="trips-next-note section-wrap" aria-label="Trip builder status">
        <span className="trips-next-mark" aria-hidden="true">↗</span>
        <div><p className="eyebrow">The next step</p><h2>Make a plan that feels like yours.</h2><p>Start with the basics, then shape each day around the places you want to see. Private saving will follow when sign-in is ready.</p><Link className="trips-builder-demo-link" href="/trips/example-kasar">Explore a sample itinerary <span aria-hidden="true">↗</span></Link></div>
      </section>
      <MotionHydrationSignal />
    </main>
  );
}
