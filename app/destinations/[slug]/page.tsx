import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BudgetCalculator from "./budget-calculator";
import MotionHydrationSignal from "../../motion-hydration-signal";
import type { BudgetDestinationSlug } from "./budget-rates";

type GuideSection = { title: string; description: string; slug?: string };
type GalleryMoment = { whisper: string; note: string };

const galleryMoments: GalleryMoment[] = [
  { whisper: "A softer kind of wild.", note: "A moment in the hills" },
  { whisper: "Stay for the light.", note: "The day, unfolding" },
  { whisper: "Where the quiet lives.", note: "Somewhere unhurried" },
  { whisper: "Take the long way.", note: "A little further on" },
  { whisper: "Let the hills linger.", note: "Time well spent" },
  { whisper: "Find your stillness.", note: "A pause between plans" },
  { whisper: "Morning, unhurried.", note: "First light, softly" },
  { whisper: "A place to pause.", note: "Room to just be" },
];

type DestinationGuide = {
  slug: BudgetDestinationSlug;
  name: string;
  region: string;
  image: string;
  headline: string;
  heroWhisper: string;
  summary: string;
  tags: string[];
  budget: string;
  duration: string;
  overview: string;
  arrivalPlan: GuideSection[];
  practicalNotes: GuideSection[];
  places: GuideSection[];
  foodAndStays: GuideSection[];
  creatorIdeas: GuideSection[];
};

const destinationGuides: DestinationGuide[] = [
  {
    slug: "kasar",
    name: "Kasar",
    region: "Kumaon · Uttarakhand",
    image: "/images/kasar.jpg",
    headline: "A quieter pause above the valley.",
    heroWhisper: "Where the ridgelines keep the last light.",
    summary: "Orchard air, open ridgelines, and room to take the long way between small discoveries.",
    tags: ["Popular", "Offbeat", "Uttarakhand"],
    budget: "₹1,500–2,500 / person / day",
    duration: "2–3 relaxed days",
    overview: "Use Kasar as a slow mountain base: leave space for short walks, changing light, and unplanned stops. This sample guide shows how TripViews can bring the practical details together in one place.",
    arrivalPlan: [
      { title: "Choose a connection", description: "Plan your route to the wider Almora area and compare current public transport options before booking." },
      { title: "Confirm the last stretch", description: "Check local taxi availability, road conditions, and your stay’s exact pickup point close to your travel date." },
      { title: "Keep a little daylight", description: "For this demo plan, aim to reach your stay before evening and confirm arrival arrangements directly." },
    ],
    practicalNotes: [
      { title: "Take it at an easy pace", description: "Keep time between stops for walking, rest, and weather changes. Distances and timings in this guide are not verified." },
      { title: "Check before you go", description: "Confirm current road access, local transport, weather, and opening arrangements with local sources." },
      { title: "Carry out what you bring in", description: "Pack out waste, respect quiet areas, and ask before photographing people or private property." },
    ],
    places: [
      { slug: "kasar-ridge-walk", title: "A ridge walk", description: "A sample slow walk for wide views and a pause at the changing light." },
      { slug: "kasar-orchard-lanes", title: "Village and orchard lanes", description: "A gentle way to explore the surroundings while keeping to public paths." },
      { slug: "kasar-quiet-viewpoint", title: "A quiet viewpoint", description: "Choose a safe, locally recommended lookout and avoid standing near exposed edges." },
    ],
    foodAndStays: [
      { title: "Small local cafés", description: "Look for simple meals nearby and confirm hours locally, especially outside busy periods." },
      { title: "Family-run stays", description: "Compare the location, road access, heating, and arrival options before reserving." },
      { title: "Ask your host", description: "Hosts can help check current transport and suggest nearby options that suit your plans." },
    ],
    creatorIdeas: [
      { title: "Make a light study", description: "Capture the same ridge at different times of day, with permission where people or private spaces appear." },
      { title: "Record the quiet details", description: "Focus on leaves, paths, and ambient sound; keep other visitors out of close-up shots unless they agree." },
    ],
  },
  {
    slug: "munsyari",
    name: "Munsyari",
    region: "Kumaon · Uttarakhand",
    image: "/images/munsyari.jpg",
    headline: "Big mountain views, slower mornings.",
    heroWhisper: "A little closer to the hush of the high Himalaya.",
    summary: "A high-mountain base for broad panoramas, unhurried days, and time outdoors.",
    tags: ["Offbeat", "Uttarakhand"],
    budget: "₹1,800–3,000 / person / day",
    duration: "3–4 relaxed days",
    overview: "This sample Munsyari guide is designed around a slower stay, with time to check conditions and choose low-pressure outings. All planning notes and estimates are illustrative.",
    arrivalPlan: [
      { title: "Plan the longer journey", description: "Compare current connections to the region and allow extra time for mountain travel." },
      { title: "Check local conditions", description: "Ask your stay about road access, transport, and weather before setting out." },
      { title: "Keep plans flexible", description: "Use a flexible arrival day and avoid relying on unverified travel times." },
    ],
    practicalNotes: [
      { title: "Acclimatize at your own pace", description: "Choose gentle activity after arrival and seek qualified advice if you feel unwell." },
      { title: "Recheck conditions", description: "Road, weather, and access details can change; confirm them close to travel." },
      { title: "Stay on known paths", description: "Ask locally about safe public routes and avoid going alone into unfamiliar terrain." },
    ],
    places: [
      { slug: "munsyari-town-viewpoint", title: "A town viewpoint", description: "A sample stop for taking in the wider mountain setting from a safe public area." },
      { slug: "munsyari-nature-walk", title: "A short nature walk", description: "Choose a route suited to current conditions and your group’s comfort." },
      { slug: "munsyari-slow-morning", title: "A slow town morning", description: "Leave room to explore nearby public lanes and local shops without rushing." },
    ],
    foodAndStays: [
      { title: "Local kitchens", description: "Ask what is available that day and confirm opening times in advance." },
      { title: "A central stay", description: "Compare access, heating, and transport arrangements before booking." },
      { title: "Plan essentials", description: "Check with your host about drinking water, connectivity, and nearby services." },
    ],
    creatorIdeas: [
      { title: "Layer the landscape", description: "Frame distant ridges from a safe viewpoint and keep a clear record of where you filmed." },
      { title: "Tell a quiet morning story", description: "Capture changing light and ambient details without disturbing residents or wildlife." },
    ],
  },
  {
    slug: "jibhi",
    name: "Jibhi",
    region: "Kullu · Himachal Pradesh",
    image: "/images/jibhi.jpg",
    headline: "Riverside trails and cedar shade.",
    heroWhisper: "Let the river set the rhythm of the morning.",
    summary: "A forest-and-river setting for slow mornings, winding lanes, and time outside.",
    tags: ["Popular", "Himachal"],
    budget: "₹1,500–2,800 / person / day",
    duration: "2–3 relaxed days",
    overview: "This demo guide treats Jibhi as a base for low-key outings and unhurried time near the forest. Use the page structure as a preview; route and cost details need local review before travel.",
    arrivalPlan: [
      { title: "Compare route options", description: "Check current connections to the wider valley and allow for changing mountain-road conditions." },
      { title: "Confirm your stay location", description: "Ask about the final approach, parking, and pickup arrangements before arrival." },
      { title: "Plan daylight arrival", description: "Keep your first evening flexible and verify current access with your host." },
    ],
    practicalNotes: [
      { title: "Respect water and forest areas", description: "Use established paths, keep distance from fast-moving water, and follow local guidance." },
      { title: "Check weather and access", description: "Confirm conditions close to your visit rather than relying on this illustrative guide." },
      { title: "Leave places as you found them", description: "Avoid litter, loud playback, and blocking shared paths for photos or filming." },
    ],
    places: [
      { slug: "jibhi-riverside-pause", title: "A riverside pause", description: "Choose a safe public spot away from slippery banks and strong currents." },
      { slug: "jibhi-cedar-walk", title: "A cedar-lined walk", description: "Ask locally for a short, suitable route and stay on marked paths." },
      { slug: "jibhi-village-lane", title: "A village lane", description: "Explore at a relaxed pace and be mindful that lanes can be private access routes." },
    ],
    foodAndStays: [
      { title: "Independent cafés", description: "Check hours and availability locally, particularly during quieter seasons." },
      { title: "Small guest stays", description: "Confirm road access, check-in timing, and what is included before reserving." },
      { title: "Simple meal planning", description: "Ask your host about nearby food options and any seasonal changes." },
    ],
    creatorIdeas: [
      { title: "Follow the soundscape", description: "Record water and forest ambience from a safe, non-intrusive public place." },
      { title: "Share a trail moment", description: "Show the route gently and avoid revealing private homes or people without consent." },
    ],
  },
  {
    slug: "sojha",
    name: "Sojha",
    region: "Kullu · Himachal Pradesh",
    image: "/images/sojha.jpg",
    headline: "A hillside pause among the trees.",
    heroWhisper: "Between cedar shadows and cloud-soft skies.",
    summary: "A small hillside escape surrounded by forest, open slopes, and mountain air.",
    tags: ["Offbeat", "Himachal"],
    budget: "₹1,400–2,600 / person / day",
    duration: "2–3 relaxed days",
    overview: "This sample Sojha guide is built around quiet walks and a flexible stay. All descriptions and planning estimates are draft demo content and need local verification.",
    arrivalPlan: [
      { title: "Check the approach", description: "Review current road access and local transport options for the dates you plan to travel." },
      { title: "Coordinate with your stay", description: "Confirm the exact location, pickup, and arrival window before setting out." },
      { title: "Leave a time buffer", description: "Keep the route plan flexible and avoid depending on unverified travel timings." },
    ],
    practicalNotes: [
      { title: "Be ready for changing conditions", description: "Check weather and road updates with local sources near your travel date." },
      { title: "Choose suitable walks", description: "Ask about path conditions and select outings that match your group’s experience." },
      { title: "Keep the forest quiet", description: "Stay on established routes, carry waste out, and avoid disturbing wildlife." },
    ],
    places: [
      { slug: "sojha-forest-edge", title: "A forest-edge walk", description: "A sample outing to enjoy the surroundings from an established public path." },
      { slug: "sojha-hillside-view", title: "An open hillside view", description: "Ask locally for a safe viewpoint and avoid steep or unstable edges." },
      { slug: "sojha-village-loop", title: "A slow village loop", description: "Take a short walk near your base while respecting private paths and homes." },
    ],
    foodAndStays: [
      { title: "Local meals", description: "Confirm what is open and available with your host before you arrive." },
      { title: "A quiet guest stay", description: "Check access, heating, and check-in details while comparing options." },
      { title: "Bring essentials", description: "Ask your stay what is available nearby so you can plan accordingly." },
    ],
    creatorIdeas: [
      { title: "Capture forest textures", description: "Focus on small details and natural light without leaving established paths." },
      { title: "Show a slower pace", description: "Create a short sequence of the walk while keeping wildlife and other visitors undisturbed." },
    ],
  },
];

export function generateStaticParams() {
  return destinationGuides.map(({ slug }) => ({ slug }));
}

function GuideCards({ items }: { items: GuideSection[] }) {
  return (
    <div className="guide-card-grid">
      {items.map((item, index) => (
        item.slug ? (
          <Link className="guide-info-card guide-info-card-link" href={`/places/${item.slug}`} key={item.title} data-scroll-reveal="row">
            <span className="guide-card-index">0{index + 1}</span>
            <div><h3>{item.title}</h3><p>{item.description}</p><span className="guide-card-open">Explore this place <span aria-hidden="true">↗</span></span></div>
          </Link>
        ) : (
          <article className="guide-info-card" key={item.title} data-scroll-reveal="row">
            <span className="guide-card-index">0{index + 1}</span>
            <div><h3>{item.title}</h3><p>{item.description}</p></div>
          </article>
        )
      ))}
    </div>
  );
}

function GuideGallery({ destinationName }: { destinationName: string }) {
  return (
    <section className="guide-gallery" aria-labelledby="guide-gallery-title">
      <div className="guide-section-heading" data-scroll-reveal="row">
        <div><p className="eyebrow">A little visual diary</p><h2 id="guide-gallery-title">{destinationName}, in little moments.</h2></div>
        <p>Eight quiet frames are waiting for your photos. Add your images to the gallery later; each one will find its own place in this mountain mosaic.</p>
      </div>
      <div className="guide-gallery-grid" aria-label={`${destinationName} photo gallery preview`}>
        {galleryMoments.map((moment, index) => (
          <figure className={`guide-gallery-card guide-gallery-card-${index + 1}`} key={moment.whisper} data-scroll-reveal={index % 2 ? "row" : "depth"}>
            <div className="guide-gallery-art" aria-hidden="true">
              <span className="guide-gallery-orb" />
              <svg viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" focusable="false">
                <path className="gallery-ridge gallery-ridge-back" d="M-30 260 150 105l93 81 116-133 156 179 104-94 61 56v256H-30z" />
                <path className="gallery-ridge gallery-ridge-mid" d="m-30 282 145-102 90 82 112-126 111 108 91-71 171 101v176H-30z" />
                <path className="gallery-ridge gallery-ridge-front" d="m-30 315 165-94 135 94 132-118 125 109 163-86v201H-30z" />
              </svg>
              <span className="guide-gallery-slot">Photo to come <i>0{index + 1}</i></span>
            </div>
            <figcaption>
              <span>{moment.note}</span>
              <blockquote>{moment.whisper}</blockquote>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default async function DestinationGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = destinationGuides.find((destination) => destination.slug === slug);
  if (!guide) notFound();

  return (
    <main className="guide-page">
      <nav className="guide-breadcrumbs" aria-label="Breadcrumb" data-scroll-reveal="row">
        <Link href="/destinations">Explore</Link><span aria-hidden="true">/</span><span aria-current="page">{guide.name}</span>
      </nav>

      <section className="guide-hero" aria-labelledby="guide-title">
        <Image className="guide-hero-photo" src={guide.image} alt={`${guide.name} mountain landscape`} fill priority sizes="(max-width: 720px) 100vw, 1240px" quality={75} />
        <div className="guide-hero-shade" aria-hidden="true" />
        <div className="guide-hero-content">
          <p className="guide-location"><span aria-hidden="true">●</span>{guide.region}</p>
          <h1 id="guide-title">{guide.name}<br /><em>{guide.headline}</em></h1>
          <p className="guide-poetic-line">{guide.heroWhisper}</p>
          <p className="guide-lede">{guide.summary}</p>
          <div className="guide-tags" aria-label="Destination categories">
            {guide.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </div>
        <span className="guide-image-caption">A TripViews destination preview</span>
      </section>

      <div className="guide-demo-notice" role="note">
        <span aria-hidden="true">i</span>
        Demo guide: descriptions, stops, route notes, trip lengths, and budgets are illustrative. Confirm current access, weather, and local guidance before travel.
      </div>

      <BudgetCalculator destinationSlug={guide.slug} destinationName={guide.name} />

      <section className="guide-snapshot" aria-label={`${guide.name} planning snapshot`} data-scroll-reveal="row">
        <div><span>Suggested pace</span><strong>{guide.duration}</strong></div>
        <div><span>Demo budget</span><strong>{guide.budget}</strong></div>
        <div><span>Good to know</span><strong>Check local conditions</strong></div>
      </section>

      <GuideGallery destinationName={guide.name} />

      <section className="guide-section guide-overview" id="overview" aria-labelledby="overview-title" data-scroll-reveal="depth">
        <div><p className="eyebrow">A feel for the place</p><h2 id="overview-title">Take the scenic<br /><em>way through.</em></h2></div>
        <p>{guide.overview}</p>
      </section>

      <section className="guide-section" id="getting-there" aria-labelledby="getting-there-title">
        <div className="guide-section-heading" data-scroll-reveal="row">
          <div><p className="eyebrow">Before you set out</p><h2 id="getting-there-title">How to get there</h2></div>
          <p>Use these as planning prompts, then check current routes and local access before your trip.</p>
        </div>
        <GuideCards items={guide.arrivalPlan} />
      </section>

      <section className="guide-practical-band" id="practical-notes" aria-labelledby="practical-title">
        <div className="guide-section-heading" data-scroll-reveal="depth">
          <div><p className="eyebrow">A little preparation</p><h2 id="practical-title">Good to know</h2></div>
          <p>Conditions change with season and weather. Treat this preview as a checklist, not a live travel update.</p>
        </div>
        <GuideCards items={guide.practicalNotes} />
      </section>

      <section className="guide-section" id="places" aria-labelledby="places-title">
        <div className="guide-section-heading" data-scroll-reveal="row">
          <div><p className="eyebrow">Small moments, nearby</p><h2 id="places-title">Places to explore</h2></div>
          <p>Tap anywhere on a card to open its place guide. These are sample ideas; confirm locations, access, and safety locally before heading out.</p>
        </div>
        <GuideCards items={guide.places} />
      </section>

      <section className="guide-locals-grid" aria-label="Food and creator inspiration">
        <div className="guide-local-panel" id="food-and-stays" aria-labelledby="food-title">
          <div className="guide-section-heading" data-scroll-reveal="row">
            <div><p className="eyebrow">Settle in</p><h2 id="food-title">Food &amp; stays</h2></div>
          </div>
          <GuideCards items={guide.foodAndStays} />
        </div>
        <div className="guide-local-panel guide-creator-panel" id="creator-ideas" aria-labelledby="creator-ideas-title">
          <div className="guide-section-heading" data-scroll-reveal="row">
            <div><p className="eyebrow">For the curious eye</p><h2 id="creator-ideas-title">Creator ideas</h2></div>
          </div>
          <GuideCards items={guide.creatorIdeas} />
        </div>
      </section>

      <section className="guide-next-step" aria-labelledby="guide-next-title" data-scroll-reveal="depth">
        <div><p className="eyebrow">Keep exploring</p><h2 id="guide-next-title">The best plans leave<br />room for a little wonder.</h2><p>Trip building and saving are coming later. For now, browse the first collection of demo destinations.</p></div>
        <Link className="button guide-explore-button" href="/destinations">Explore destinations <span aria-hidden="true">↗</span></Link>
      </section>
      <MotionHydrationSignal />
    </main>
  );
}
