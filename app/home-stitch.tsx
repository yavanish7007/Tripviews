import Image from "next/image";

const guides = [
  { slug: "kasar", name: "Kasar Devi", meta: "2,116 m · Kumaon", count: "14 places", image: "/images/stitch-home/kasar-devi-ridge.jpg", alt: "Twilight glow on the Kasar Devi mountain ridge", line: "Crank’s Ridge quiet & dusk horizons.", description: "Pine-lined ridge walks, slow cafés, and clear Trishul sunset frames.", budget: "~₹4,800 / 3d", tags: ["Uttarakhand", "Ridge walks"] },
  { slug: "munsyari", name: "Munsyari", meta: "2,200 m · Johar", count: "11 places", image: "/images/stitch-home/munsyari-panchachuli.jpg", alt: "Panchachuli snow peaks at dawn from Munsyari", line: "Five snow peaks at first light.", description: "Khaliya Top trailheads, Sarmoli homestays, and crisp alpine dawns.", budget: "~₹6,400 / 4d", tags: ["Uttarakhand", "High Himalaya"] },
  { slug: "jibhi", name: "Jibhi", meta: "1,600 m · Tirthan", count: "16 places", image: "/images/stitch-home/jibhi-pine-valley.jpg", alt: "Wooden riverside cottage in Jibhi valley", line: "Cedar bridges over cold water.", description: "Riverside timber stays, Jalori Pass detours, and hidden waterfalls.", budget: "~₹5,200 / 3d", tags: ["Himachal", "River stays"] },
  { slug: "sojha", name: "Sojha", meta: "2,680 m · Seraj", count: "9 places", image: "/images/stitch-home/sojha-cedar-mist.jpg", alt: "Cedar mist along a Sojha forest trail", line: "Still meadows above the pass.", description: "Serolsar Lake forest walks, Raghupur Fort camp views, and quiet nights.", budget: "~₹4,400 / 2d", tags: ["Himachal", "Forest trails"] },
];

const planning = [
  ["01", "Bus vs. own-vehicle math", "Compare overnight Volvo + shared cab fares against fuel and mountain parking from Delhi, Lucknow, or Rishikesh."],
  ["02", "Access & last-checked dates", "Every guide states seasonal road notes, trail timings, and the exact month a local contributor verified it."],
  ["03", "Day-wise trip boards", "Save viewpoints, cafés, and stays into ordered trip days, add route notes, and share a clean read-only link."],
];

const steps = [
  ["01", "Browse destination guides", "Start with a place that fits your pace. Each guide brings together access notes, local places, and rough trip costs."],
  ["02", "Build your day-wise board", "Save the viewpoints, cafés, and stays you like, then arrange them into a plan that feels right for your trip."],
  ["03", "Navigate & share cleanly", "Keep practical notes close, open directions when you need them, and share a read-only plan with your people."],
];

function Mark() {
  return <span className="home-brand-mark" aria-hidden="true"><svg viewBox="0 0 36 36" fill="none"><path d="M5 26.5 14.1 12l5.1 7.1 3.5-4.7L31 26.5H5Z"/><path d="m11.1 26.5 6.6-10.1 6.9 10.1"/><circle cx="26.8" cy="9.2" r="2.2"/></svg></span>;
}

export default function HomeStitch() {
  return <main className="home-stitch">
    <section className="hs-hero" aria-labelledby="hs-title">
      <div className="hs-hero-inner">
        <span className="hs-overline">FIELD GUIDES · UTTARAKHAND & HIMACHAL</span>
        <h1 id="hs-title">Quiet ridges, practical plans.</h1>
        <p className="hs-subline">Where cedar mist meets morning light above the valley.</p>
        <p className="hs-intro">Curated mountain guides, honest bus and road costs, and creator-tested filming spots across Uttarakhand and Himachal.</p>
        <form className="hs-search" action="/destinations" method="get" role="search">
          <span aria-hidden="true" className="hs-search-icon">⌕</span><label className="sr-only" htmlFor="hs-search">Search destinations</label><input id="hs-search" name="q" placeholder="Search Kasar, Munsyari, Jibhi, Sojha..." maxLength={60}/><button type="submit">Explore <span aria-hidden="true">↗</span></button>
        </form>
        <div className="hs-chips" aria-label="Popular destinations">{["All guides", "Kasar Devi", "Munsyari", "Jibhi", "Sojha"].map((name, i) => <a key={name} className={i === 0 ? "is-active" : ""} href={i === 0 ? "/destinations" : `/destinations?destination=${encodeURIComponent(name.toLowerCase())}`}>{name}</a>)}</div>
      </div>
    </section>

    <section className="hs-strip" aria-label="A few mountain places to begin">
      <a className="hs-strip-note" href="#guides"><span>START SOMEWHERE GOOD</span><strong>Four quiet corners<br/>of the Himalaya.</strong><i>Explore the guides ↘</i></a>
      {guides.map((guide, index) => <a key={guide.slug} className="hs-strip-photo" href={`/destinations/${guide.slug}`}><Image src={guide.image} alt={guide.alt} width={1200} height={800} loading={index === 0 ? "eager" : "lazy"} sizes="(max-width: 700px) 70vw, 24vw"/><span>{guide.name}</span></a>)}
    </section>

    <section className="hs-section hs-guides" id="guides" aria-labelledby="hs-guides-title">
      <div className="hs-heading"><div><span className="hs-overline">A GOOD PLACE TO BEGIN</span><h2 id="hs-guides-title">Initial destination guides</h2><p>Four mountain bases with verified access notes, rough daily budgets, and creator-tested viewpoints.</p></div><a className="hs-text-link" href="/destinations">Explore all guides <span>↗</span></a></div>
      <div className="hs-guides-grid">{guides.map((guide, index) => <a key={guide.slug} className="hs-guide-card" href={`/destinations/${guide.slug}`}>
        <div className="hs-guide-image"><Image src={guide.image} alt={guide.alt} width={1200} height={800} sizes="(max-width: 700px) 90vw, (max-width: 1100px) 44vw, 25vw"/><span className="hs-guide-index">0{index + 1}</span><span className="hs-guide-count">{guide.count}</span></div>
        <div className="hs-guide-content"><div className="hs-guide-topline"><span>{guide.meta}</span><span>LAST CHECKED · NOV 2026</span></div><h3>{guide.name}</h3><p className="hs-guide-line">{guide.line}</p><p className="hs-guide-description">{guide.description}</p><div className="hs-guide-bottom"><div className="hs-tags">{guide.tags.map(tag => <span key={tag}>{tag}</span>)}</div><strong>{guide.budget}</strong></div></div>
      </a>)}</div>
    </section>

    <section className="hs-section hs-planning" aria-labelledby="hs-planning-title">
      <div className="hs-heading"><div><span className="hs-overline">LESS GUESSWORK, MORE GETTING THERE</span><h2 id="hs-planning-title">Practical trip planning</h2><p>Built around real transit constraints, rough budgets, and shareable day-by-day boards.</p></div></div>
      <div className="hs-planning-grid">{planning.map(([n, title, copy]) => <article className="hs-planning-card" key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p><a href="/trips">See how it works <b>↗</b></a></article>)}</div>
    </section>

    <section className="hs-film" aria-labelledby="hs-film-title">
      <div className="hs-film-photo"><Image src="/images/stitch-home/sojha-cedar-mist.jpg" alt="Misty cedar trees along a mountain trail in Sojha" width={1600} height={1100} sizes="(max-width: 800px) 100vw, 52vw"/></div>
      <div className="hs-film-copy"><span className="hs-overline">FOR TRAVEL CREATORS</span><h2 id="hs-film-title">Filming notes<br/>with clear credit.</h2><p>Share exact sunrise windows, tripod-friendly pullouts, and local access tips. Approved contributions carry your name and handle right on the place guide.</p><div><a className="hs-button-light" href="/contribute">Submit a spot <span>↗</span></a><a className="hs-button-quiet" href="/about">Review guidelines</a></div></div>
    </section>

    <section className="hs-section hs-how" aria-labelledby="hs-how-title">
      <div className="hs-heading"><div><span className="hs-overline">THOUGHTFUL, FROM START TO FINISH</span><h2 id="hs-how-title">How TripViews works</h2></div></div>
      <div className="hs-steps">{steps.map(([n, title, copy]) => <article key={n} className="hs-step"><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>

    <footer className="hs-footer">
      <div className="hs-footer-main"><div className="hs-footer-brand"><a className="hs-brand" href="/"><Mark/><span>TripViews</span></a><p>Practical mountain discovery and trip planning for travelers and creators.</p></div>
        <nav aria-label="Explore"><h2>Explore</h2><a href="/destinations">All guides</a><a href="/destinations/kasar">Kasar Devi</a><a href="/destinations/munsyari">Munsyari</a><a href="/destinations/jibhi">Jibhi</a><a href="/destinations/sojha">Sojha</a></nav>
        <nav aria-label="Plan"><h2>Plan</h2><a href="/trips">My trips</a><a href="/trips/new">Build a trip</a><a href="/contribute">Share a local tip</a></nav>
        <nav aria-label="More"><h2>More</h2><a href="/about">About TripViews</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav>
      </div><div className="hs-footer-bottom"><span>© 2026 TripViews · Preview content is illustrative.</span><span>Made for the way there.</span></div>
    </footer>
  </main>;
}
