import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MotionHydrationSignal from "../../motion-hydration-signal";

type DemoPlace = {
  slug: string;
  name: string;
  destinationSlug: string;
  destinationName: string;
  region: string;
  image: string;
  category: string;
  poeticLine: string;
  overview: string;
  visitTime: string;
  bestFor: string;
  cost: string;
  accessNote: string;
  creatorPrompt: string;
  mapQuery: string;
};

const places: DemoPlace[] = [
  {
    slug: "kasar-ridge-walk", name: "A ridge walk", destinationSlug: "kasar", destinationName: "Kasar", region: "Kumaon · Uttarakhand", image: "/images/kasar.jpg", category: "Scenic walk", poeticLine: "Where the ridgeline keeps the last light.", overview: "A sample place story for a gentle walk and a little room to pause. This copy is a design placeholder, not a verified route description.", visitTime: "1–2 hours · demo", bestFor: "Soft morning light · demo", cost: "No verified fee", accessNote: "Route, public access, terrain, and conditions need local verification before visiting.", creatorPrompt: "Try a slow panorama, then turn toward the small details along the path. Stay on a confirmed public route and keep clear of exposed edges.", mapQuery: "ridge walk, Kasar, Uttarakhand",
  },
  {
    slug: "kasar-orchard-lanes", name: "Village and orchard lanes", destinationSlug: "kasar", destinationName: "Kasar", region: "Kumaon · Uttarakhand", image: "/images/kasar.jpg", category: "Local walk", poeticLine: "A slower path through the mountain day.", overview: "A sample idea for noticing the quieter lanes around a mountain stay. This is placeholder content; confirm that any path is public before entering.", visitTime: "About 1 hour · demo", bestFor: "Unhurried afternoons · demo", cost: "No verified fee", accessNote: "Do not enter private land or orchards without permission. Confirm a suitable public route with a local host.", creatorPrompt: "Frame textures, leaves, and changing light without filming homes or residents without their permission.", mapQuery: "public walking paths, Kasar, Uttarakhand",
  },
  {
    slug: "kasar-quiet-viewpoint", name: "A quiet viewpoint", destinationSlug: "kasar", destinationName: "Kasar", region: "Kumaon · Uttarakhand", image: "/images/kasar.jpg", category: "Viewpoint", poeticLine: "Let the hills do the talking.", overview: "A placeholder for a calm lookout chosen with local guidance. No specific viewpoint or access point is verified in this demo.", visitTime: "30–60 minutes · demo", bestFor: "Clear-weather pauses · demo", cost: "No verified fee", accessNote: "Ask locally for a safe public viewpoint. Avoid unstable ground and exposed edges; check current conditions.", creatorPrompt: "Let the horizon sit wide in the frame, and keep the camera behind safe barriers or well back from edges.", mapQuery: "public viewpoint, Kasar, Uttarakhand",
  },
  {
    slug: "munsyari-town-viewpoint", name: "A town viewpoint", destinationSlug: "munsyari", destinationName: "Munsyari", region: "Kumaon · Uttarakhand", image: "/images/munsyari.jpg", category: "Viewpoint", poeticLine: "A little closer to the hush of the high Himalaya.", overview: "A sample stop for taking in a broad mountain setting from a safe public place. The exact location is not verified in this preview.", visitTime: "30–60 minutes · demo", bestFor: "Clear mornings · demo", cost: "No verified fee", accessNote: "Confirm the viewpoint, road access, weather, and any local restrictions before setting out.", creatorPrompt: "Use a steady wide frame, then capture the shifting light. Avoid flying drones unless local rules and permissions allow it.", mapQuery: "public viewpoint, Munsyari, Uttarakhand",
  },
  {
    slug: "munsyari-nature-walk", name: "A short nature walk", destinationSlug: "munsyari", destinationName: "Munsyari", region: "Kumaon · Uttarakhand", image: "/images/munsyari.jpg", category: "Nature walk", poeticLine: "Take the day one quiet step at a time.", overview: "A flexible sample outing, meant to be replaced with a researched route and accurate access details later.", visitTime: "1–2 hours · demo", bestFor: "A gentle outdoor break · demo", cost: "No verified fee", accessNote: "Choose only a locally confirmed route suitable for your group and current conditions. Do not rely on this demo for navigation.", creatorPrompt: "Tell the walk through small details—wind, trail textures, or distant ridges—without disturbing wildlife or other visitors.", mapQuery: "public nature walk, Munsyari, Uttarakhand",
  },
  {
    slug: "munsyari-slow-morning", name: "A slow town morning", destinationSlug: "munsyari", destinationName: "Munsyari", region: "Kumaon · Uttarakhand", image: "/images/munsyari.jpg", category: "Local experience", poeticLine: "Some mornings are better left unhurried.", overview: "A demo prompt to leave space for a relaxed morning near your base. Specific businesses, lanes, and opening times are not listed or verified.", visitTime: "A relaxed morning · demo", bestFor: "Slow starts · demo", cost: "Varies · confirm locally", accessNote: "Check opening times and public access locally; be considerate around homes, shops, and community spaces.", creatorPrompt: "Capture a small morning ritual or scene only when it does not intrude on someone's privacy.", mapQuery: "public places, Munsyari, Uttarakhand",
  },
  {
    slug: "jibhi-riverside-pause", name: "A riverside pause", destinationSlug: "jibhi", destinationName: "Jibhi", region: "Kullu · Himachal Pradesh", image: "/images/jibhi.jpg", category: "Nature spot", poeticLine: "Let the river set the rhythm.", overview: "A sample idea for a quiet pause near water. This is not a verified river access point or safety assessment.", visitTime: "30–60 minutes · demo", bestFor: "A calm break · demo", cost: "No verified fee", accessNote: "Use only confirmed public access. Keep well away from fast water, slippery banks, and changing river conditions.", creatorPrompt: "Record the soundscape from a safe distance; do not step into the water or block shared access for a shot.", mapQuery: "public riverside, Jibhi, Himachal Pradesh",
  },
  {
    slug: "jibhi-cedar-walk", name: "A cedar-lined walk", destinationSlug: "jibhi", destinationName: "Jibhi", region: "Kullu · Himachal Pradesh", image: "/images/jibhi.jpg", category: "Forest walk", poeticLine: "A little shade, a little more time.", overview: "A demo prompt for a short walk among trees. The actual trail, access, length, and conditions need local confirmation.", visitTime: "1–2 hours · demo", bestFor: "A quiet forest break · demo", cost: "No verified fee", accessNote: "Ask locally for a public, suitable path and stay on marked routes. Avoid entering closed or private forest areas.", creatorPrompt: "Look for changing light and small natural textures; keep wildlife undisturbed and avoid loud playback.", mapQuery: "public forest walk, Jibhi, Himachal Pradesh",
  },
  {
    slug: "jibhi-village-lane", name: "A village lane", destinationSlug: "jibhi", destinationName: "Jibhi", region: "Kullu · Himachal Pradesh", image: "/images/jibhi.jpg", category: "Local walk", poeticLine: "Find the story between the stops.", overview: "A sample idea for an unhurried walk near your base. It does not identify a specific lane or imply public access.", visitTime: "About 1 hour · demo", bestFor: "An easy wander · demo", cost: "Varies · confirm locally", accessNote: "Some lanes lead to private homes. Check where public access ends, respect residents, and ask before taking photos.", creatorPrompt: "Let the place speak through details, while leaving residents and private spaces out of close-up shots unless they agree.", mapQuery: "public village lane, Jibhi, Himachal Pradesh",
  },
  {
    slug: "sojha-forest-edge", name: "A forest-edge walk", destinationSlug: "sojha", destinationName: "Sojha", region: "Kullu · Himachal Pradesh", image: "/images/sojha.jpg", category: "Nature walk", poeticLine: "Between cedar shadows and cloud-soft skies.", overview: "A placeholder for a short nature outing from a confirmed public route. The actual trail and current access are not verified here.", visitTime: "1–2 hours · demo", bestFor: "A quiet outdoor pause · demo", cost: "No verified fee", accessNote: "Ask locally about current path conditions and stay on established routes. Avoid going alone into unfamiliar terrain.", creatorPrompt: "Create a slow sequence of textures and light without leaving the trail or disturbing wildlife.", mapQuery: "public forest walk, Sojha, Himachal Pradesh",
  },
  {
    slug: "sojha-hillside-view", name: "An open hillside view", destinationSlug: "sojha", destinationName: "Sojha", region: "Kullu · Himachal Pradesh", image: "/images/sojha.jpg", category: "Viewpoint", poeticLine: "A little closer to the clouds.", overview: "A demo concept for a place to pause and take in the landscape. No exact lookout or route is supplied in this preview.", visitTime: "30–60 minutes · demo", bestFor: "A clear-sky pause · demo", cost: "No verified fee", accessNote: "Confirm the location and safe public access with someone local. Avoid steep, unstable, or exposed edges.", creatorPrompt: "Keep the composition calm and wide, with a safe distance from slopes and no drone use without permission.", mapQuery: "public viewpoint, Sojha, Himachal Pradesh",
  },
  {
    slug: "sojha-village-loop", name: "A slow village loop", destinationSlug: "sojha", destinationName: "Sojha", region: "Kullu · Himachal Pradesh", image: "/images/sojha.jpg", category: "Local walk", poeticLine: "Take the long way through a quieter day.", overview: "A sample prompt for an easy wander close to your stay. It is not a mapped or verified route.", visitTime: "About 1 hour · demo", bestFor: "A gentle afternoon · demo", cost: "Varies · confirm locally", accessNote: "Check which paths are public and follow local guidance; do not cross private property or closed areas.", creatorPrompt: "Notice small transitions from lane to landscape while respecting homes, residents, and community privacy.", mapQuery: "public walking route, Sojha, Himachal Pradesh",
  },
];

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

function PlaceGallery({ place }: { place: DemoPlace }) {
  const moments = [
    { label: "A wider frame", quote: "Let the landscape breathe." },
    { label: "A closer detail", quote: "Small things stay with us." },
    { label: "A pause in the day", quote: "Keep a little room for wonder." },
  ];

  return (
    <section className="place-gallery" aria-labelledby="place-gallery-title" data-scroll-reveal="depth">
      <div className="place-section-heading">
        <div><p className="eyebrow">A visual note</p><h2 id="place-gallery-title">{place.destinationName}, in a few frames.</h2></div>
        <p>More place photos can be added after you have selected and cleared the images.</p>
      </div>
      <div className="place-gallery-grid">
        {moments.map((moment, index) => (
          <figure className={`place-gallery-frame place-gallery-frame-${index + 1}`} key={moment.label} data-scroll-reveal="row">
            <div className="place-gallery-art" aria-hidden="true"><span className="place-gallery-sun" /><svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" focusable="false"><path d="m-15 185 93-83 47 44 78-91 73 85 54-43 86 78v100H-15z" /><path d="m-15 207 90-53 58 40 85-68 78 63 67-40 54 52v84H-15z" /></svg></div>
            <figcaption><span>Photo to come · 0{index + 1}</span><blockquote>{moment.quote}</blockquote></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default async function PlaceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const place = places.find((item) => item.slug === slug);
  if (!place) notFound();

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`;

  return (
    <main className="place-page">
      <nav className="guide-breadcrumbs place-breadcrumbs" aria-label="Breadcrumb" data-scroll-reveal="row">
        <Link href="/destinations">Explore</Link><span aria-hidden="true">/</span><Link href={`/destinations/${place.destinationSlug}`}>{place.destinationName}</Link><span aria-hidden="true">/</span><span aria-current="page">{place.name}</span>
      </nav>

      <section className="place-hero" aria-labelledby="place-title">
        <Image className="place-hero-image" src={place.image} alt={`${place.destinationName} mountain landscape`} fill priority sizes="(max-width: 720px) 100vw, 1240px" quality={75} />
        <div className="place-hero-shade" aria-hidden="true" />
        <div className="place-hero-copy" data-scroll-reveal="depth">
          <p className="place-kicker"><span />{place.destinationName} · {place.region}</p>
          <p className="place-category">{place.category} <span aria-hidden="true">·</span> Demo place</p>
          <h1 id="place-title">{place.name}</h1>
          <p className="place-poetic-line">{place.poeticLine}</p>
          <p className="place-hero-description">A small place story, ready for your own point of view.</p>
        </div>
        <span className="place-image-caption">A TripViews place preview</span>
      </section>

      <div className="place-demo-notice" role="note"><span aria-hidden="true">i</span><p><strong>Demo content:</strong> This page is a layout preview. Place descriptions, visit times, access notes, and costs are placeholders—not verified travel guidance. Check current details locally before visiting.</p></div>

      <div className="place-content-grid">
        <div className="place-main-content">
          <section className="place-overview" aria-labelledby="place-overview-title" data-scroll-reveal="depth">
            <p className="eyebrow">A feel for the place</p>
            <h2 id="place-overview-title">A moment worth<br /><em>making your own.</em></h2>
            <p>{place.overview}</p>
          </section>

          <section className="place-details" aria-labelledby="place-details-title">
            <div className="place-section-heading"><div><p className="eyebrow">A few useful notes</p><h2 id="place-details-title">Before you go</h2></div></div>
            <div className="place-fact-grid">
              <article className="place-fact-card" data-scroll-reveal="row"><span className="place-fact-icon" aria-hidden="true">◷</span><div><span>Time to allow</span><strong>{place.visitTime}</strong></div></article>
              <article className="place-fact-card" data-scroll-reveal="row"><span className="place-fact-icon" aria-hidden="true">✦</span><div><span>A nice moment</span><strong>{place.bestFor}</strong></div></article>
              <article className="place-fact-card" data-scroll-reveal="row"><span className="place-fact-icon" aria-hidden="true">₹</span><div><span>Cost note</span><strong>{place.cost}</strong></div></article>
            </div>
            <article className="place-access-card" data-scroll-reveal="row"><span className="place-access-mark" aria-hidden="true">↗</span><div><p className="eyebrow">Access note · demo</p><h3>Check the way in.</h3><p>{place.accessNote}</p></div></article>
          </section>

          <section className="place-creator-card" aria-labelledby="place-creator-title" data-scroll-reveal="depth">
            <div className="place-creator-orbit" aria-hidden="true">✳</div>
            <div className="place-creator-copy">
              <p className="eyebrow">A creator’s perspective · demo</p>
              <h2 id="place-creator-title">Your point of view<br /><em>could live here.</em></h2>
              <blockquote>{place.creatorPrompt}</blockquote>
              <p className="place-creator-footnote">Creator notes will be reviewed before they appear. Instagram username can be optional profile information; whether it appears publicly is still to be decided.</p>
            </div>
            <div className="place-creator-stamp"><span>TRIPVIEWS</span><strong>Field<br />notes</strong><small>made for sharing</small></div>
          </section>

          <PlaceGallery place={place} />
        </div>

        <aside className="place-side-column" aria-label="Place actions and summary">
          <section className="place-action-card" aria-labelledby="place-action-title" data-scroll-reveal="row">
            <p className="eyebrow">Keep this close</p>
            <h2 id="place-action-title">Make room<br />for a detour.</h2>
            <p>Saving places to a trip will require sign-in when trip planning is connected.</p>
            <button className="place-save-button" type="button" disabled aria-describedby="place-save-note"><span aria-hidden="true">＋</span> Save to a trip</button>
            <small id="place-save-note">Saving is not available in this demo yet.</small>
            <a className="place-map-link" href={mapsHref} target="_blank" rel="noopener noreferrer"><span aria-hidden="true">↗</span> Search this area in Maps</a>
            <small className="place-map-note">This opens an area search, not a verified place pin.</small>
          </section>

          <section className="place-community-card" aria-labelledby="place-community-title" data-scroll-reveal="row">
            <span className="place-community-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle className="place-community-icon-dot" cx="17.5" cy="6.7" r=".9" />
              </svg>
            </span>
            <p className="eyebrow">Find us between the views</p>
            <h2 id="place-community-title">Keep the story going.</h2>
            <p>Follow TripViews for more mountain moments. Been here? Share what this place felt like through your eyes.</p>
            <div className="place-community-profile" aria-label="TripViews Instagram profile link coming soon">
              <span aria-hidden="true">◎</span><span>TripViews on Instagram</span><small>profile link coming soon</small>
            </div>
            <Link className="place-community-share" href="/#field-notes">
              <span>Share your experience</span><span aria-hidden="true">↗</span>
            </Link>
            <small className="place-community-note">This is a preview for now; nothing is saved or sent.</small>
          </section>

          <section className="place-report-card" aria-labelledby="place-report-title" data-scroll-reveal="row">
            <span className="place-report-icon" aria-hidden="true">i</span>
            <div><h2 id="place-report-title">Help keep details thoughtful.</h2><p>Reporting inaccurate information will be available once TripViews has its review process.</p></div>
          </section>
        </aside>
      </div>

      <section className="place-next-step" aria-labelledby="place-next-title" data-scroll-reveal="depth">
        <div><p className="eyebrow">Keep exploring</p><h2 id="place-next-title">There’s more to find<br />around {place.destinationName}.</h2><p>Continue with the destination guide or browse the other demo destinations.</p></div>
        <div className="place-next-links"><Link className="button" href={`/destinations/${place.destinationSlug}`}>Back to {place.destinationName} <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/destinations">Explore all places <span aria-hidden="true">→</span></Link></div>
      </section>
      <MotionHydrationSignal />
    </main>
  );
}
