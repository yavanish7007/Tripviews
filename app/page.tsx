import { connection } from "next/server";
import Image from "next/image";
import FieldNotesPreview from "./field-notes-preview";

const destinations = [
  { name: "Kasar", descriptor: "Quiet ridgelines & orchard air", tone: "kasar", image: "/images/kasar.jpg" },
  { name: "Munsyari", descriptor: "Big mountain views, slow mornings", tone: "munsyari", image: "/images/munsyari.jpg" },
  { name: "Jibhi", descriptor: "Riverside trails & cedar woods", tone: "jibhi", image: "/images/jibhi.jpg" },
  { name: "Sojha", descriptor: "A little closer to the clouds", tone: "sojha", image: "/images/sojha.jpg" },
];

export default async function HomePage() {
  await connection();

  return (
    <>
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <svg className="shape-definitions" aria-hidden="true" focusable="false">
            <defs>
              <clipPath id="hero-blob" clipPathUnits="objectBoundingBox">
                <path d="M.4 0H.94Q.99 0 .99.06V.88Q.99.98 .9.98H.34Q.22.98 .22.86V.69C.22.61 .25.57 .34.53C.43.49 .46.45 .46.36V.2Q.46.04 .4 0Z" />
              </clipPath>
            </defs>
          </svg>
          <div className="hero-visual" data-scroll-parallax aria-hidden="true">
            <div className="hero-shade" />
          </div>
          <div className="hero-glass hero-glass-top" aria-hidden="true"><span className="glass-orbit">↗</span><span><strong>Local perspective</strong><small>Worth the winding road</small></span></div>
          <div className="hero-copy" data-scroll-reveal="depth">
            <p className="eyebrow hero-eyebrow"><span /> A little closer to the mountains</p>
            <h1 id="hero-title">Find your next<br /><em>view from here.</em></h1>
            <p className="hero-description">
              Local places, practical details, and ideas worth taking the long way for.
            </p>
            <form className="search-form" action="/destinations" method="get" role="search">
              <label className="sr-only" htmlFor="destination-search">Search destinations or places</label>
              <span className="search-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></svg>
              </span>
              <input id="destination-search" name="q" type="search" placeholder="Where would you like to go?" autoComplete="off" maxLength={60} />
              <button type="submit" aria-label="Search destinations" title="Search destinations">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></svg>
              </button>
            </form>
            <div className="hero-footnote">
              <span className="footnote-dot" /> Starting with Kasar, Munsyari, Jibhi &amp; Sojha
            </div>
          </div>

          <div className="hero-note glass-panel" aria-label="TripViews guide details">
            <span className="note-icon" aria-hidden="true">✳</span>
            <span><strong>Useful, grounded guides</strong><small>Access · costs · local finds</small></span>
          </div>
          <a className="scroll-cue" href="#destinations" aria-label="Scroll to featured destinations"><span /> Scroll to explore</a>
        </section>

        <section className="destinations section-wrap" id="destinations" aria-labelledby="destinations-title">
          <div className="section-heading" data-scroll-reveal="depth">
            <div>
              <p className="eyebrow">Places to begin</p>
              <h2 id="destinations-title">A few good places<br className="mobile-break" /> to get lost.</h2>
            </div>
            <a className="text-link" href="/destinations">All destinations <span aria-hidden="true">↗</span></a>
          </div>
          <div className="destination-grid">
            {destinations.map((destination, index) => (
              <a className={`destination-card ${destination.tone}`} data-scroll-reveal="card" href={`/destinations?destination=${encodeURIComponent(destination.name.toLowerCase())}`} key={destination.name}>
                <Image className="destination-photo" data-scroll-parallax src={destination.image} alt="" fill sizes="(max-width: 720px) 85vw, (max-width: 1080px) 42vw, 25vw" quality={75} />
                <span className="destination-index">0{index + 1}</span>
                <span className="destination-card-copy">
                  <span className="destination-kicker">Uttarakhand · Himalaya</span>
                  <strong>{destination.name}</strong>
                  <span className="destination-descriptor">{destination.descriptor}</span>
                </span>
                <span className="destination-open" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>

        <section className="planning-band" aria-labelledby="planning-title">
          <div className="planning-intro" data-scroll-reveal="depth">
            <p className="eyebrow">Make the day yours</p>
            <h2 id="planning-title">The small details<br />make a trip.</h2>
            <p>Get a feel for the journey before you go, from how to get there to where to pause along the way.</p>
            <a className="text-link" href="/destinations">Find your starting point <span aria-hidden="true">→</span></a>
          </div>
          <div className="planning-list" data-scroll-reveal>
            <article className="planning-item" data-scroll-reveal="row">
              <span className="planning-number">01</span>
              <span className="planning-symbol symbol-route" aria-hidden="true">↗</span>
              <div><h3>Getting there</h3><p>Access context and directions for the places ahead.</p></div>
            </article>
            <article className="planning-item" data-scroll-reveal="row">
              <span className="planning-number">02</span>
              <span className="planning-symbol symbol-stay" aria-hidden="true">⌂</span>
              <div><h3>Local finds</h3><p>Ideas for places to visit, eat, and stay.</p></div>
            </article>
            <article className="planning-item" data-scroll-reveal="row">
              <span className="planning-number">03</span>
              <span className="planning-symbol symbol-cost" aria-hidden="true">₹</span>
              <div><h3>A rough budget</h3><p>Approximate costs to help you plan at your own pace.</p></div>
            </article>
          </div>
        </section>

        <section className="creator-section section-wrap" aria-labelledby="creator-title">
          <div className="creator-art" data-scroll-reveal="depth" aria-hidden="true">
            <Image className="creator-photo" data-scroll-parallax src="/images/creator%20section.jpg" alt="" fill sizes="(max-width: 720px) 90vw, (max-width: 1080px) 48vw, 42vw" quality={75} />
            <div className="creator-caption"><span className="caption-dot" /> A view worth waiting for</div>
          </div>
          <div className="creator-copy" data-scroll-reveal="depth">
            <p className="eyebrow">Seen along the way</p>
            <h2 id="creator-title">A local tip can<br />change the whole trip.</h2>
            <p>Discover thoughtful filming ideas and practical notes from people who know these places. Every published contribution is credited to its creator.</p>
            <a className="button button-outline" href="/contribute">Share what you know <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section id="field-notes" className="field-notes-section section-wrap" aria-labelledby="field-notes-title" data-scroll-reveal="depth">
          <div className="field-notes-card">
            <div className="field-notes-intro">
              <p className="eyebrow">TripViews field notes</p>
              <h2 id="field-notes-title">Every trip has<br /><em>a point of view.</em></h2>
              <p>Tell us about a place that stayed with you. Share your Instagram username if you’d like a personal hello and a chance to tell us how the experience felt.</p>
              <div className="field-notes-promise"><span aria-hidden="true">✳</span><p><strong>Your voice, your choice.</strong><br />Your handle is for a possible one-time hello. It won’t appear publicly in this preview.</p></div>
            </div>
            <FieldNotesPreview />
          </div>
        </section>

        <section className="how-it-works" aria-labelledby="how-title">
          <div className="how-heading" data-scroll-reveal="depth">
            <p className="eyebrow">A simple way to get going</p>
            <h2 id="how-title">From daydream to day out.</h2>
          </div>
          <div className="steps-grid">
            <article className="step-card" data-scroll-reveal="row"><span className="step-number">01</span><span className="step-mark" aria-hidden="true">⌕</span><h3>Explore a place</h3><p>Browse mountain guides and find the details that fit your kind of trip.</p></article>
            <article className="step-card" data-scroll-reveal="row"><span className="step-number">02</span><span className="step-mark" aria-hidden="true">＋</span><h3>Save what speaks to you</h3><p>Gather places and ideas into a trip you can shape day by day.</p></article>
            <article className="step-card" data-scroll-reveal="row"><span className="step-number">03</span><span className="step-mark" aria-hidden="true">↗</span><h3>Take it with you</h3><p>Keep your plan close, open directions, and share it with your people.</p></article>
          </div>
        </section>
      </main>

    </>
  );
}
