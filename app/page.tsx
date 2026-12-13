import { connection } from "next/server";
import Image from "next/image";
import FieldNotesPreview from "./field-notes-preview";
import HomeCurvedGallery from "./home-curved-gallery";
import HomeThreeGallery from "./home-three-gallery";
import HomeScrollRig from "./home-scroll-rig";
import MotionHydrationSignal from "./motion-hydration-signal";
import { DESTINATIONS } from "./destinations/destination-data";

function revealLetters(text: string, prefix: string) {
  return text.split(/(\s+)/).map((word, wordIndex) => /^\s+$/.test(word)
    ? word
    : <span className="home-motion-word" key={`${prefix}-word-${wordIndex}`}>{Array.from(word, (letter, index) => (
      <span className="home-motion-letter" key={`${prefix}-${wordIndex}-${index}`} aria-hidden="true">{letter}</span>
    ))}</span>);
}

export default async function HomePage() {
  await connection();

  return (
    <>
      <main>
        <section className="hero home-stitch-hero" aria-labelledby="hero-title" data-home-story>
          <HomeCurvedGallery />
          <HomeThreeGallery />
          <HomeScrollRig />
          <div className="hero-copy" data-scroll-reveal="depth">
            <h1 id="hero-title" data-home-letter-reveal aria-label="Quiet ridges, practical plans."><span className="home-motion-line" aria-hidden="true">{revealLetters("Quiet ridges, practical plans.", "hero-one")}</span></h1>
            <p className="hero-tagline">Where cedar mist meets morning light above the valley.</p>
            <p className="hero-description">
              Curated mountain guides, honest bus and road costs, and creator-tested filming spots across Uttarakhand and Himachal.
            </p>
            <form className="search-form" action="/destinations" method="get" role="search">
              <label className="sr-only" htmlFor="destination-search">Search destinations</label>
              <span className="search-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></svg>
              </span>
              <input id="destination-search" name="q" type="search" placeholder="Search Kasar, Munsyari, Jibhi, Sojha..." autoComplete="off" maxLength={60} />
              <button type="submit" aria-label="Explore destinations" title="Explore destinations">Explore</button>
            </form>
            <nav className="home-destination-chips" aria-label="Featured destinations">
              <a className="home-chip-active" href="/destinations">All guides</a>
              {DESTINATIONS.map((destination) => (
                <a key={destination.slug} href={`/destinations?destination=${encodeURIComponent(destination.name.toLowerCase())}`}>{destination.name}</a>
              ))}
            </nav>
            <div className="hero-footnote">
              <span className="footnote-dot" /> Starting with Kasar, Munsyari, Jibhi &amp; Sojha
            </div>
          </div>

          <a className="scroll-cue" href="#destinations" aria-label="Scroll to featured destinations"><span /> Scroll to explore</a>
        </section>

        <section className="destinations section-wrap" id="destinations" aria-labelledby="destinations-title" data-home-depth-section>
          <div className="section-heading" data-scroll-reveal="depth">
            <div>
              <p className="eyebrow">Places to begin</p>
              <h2 id="destinations-title" data-home-letter-reveal aria-label="A few good places to get lost."><span className="home-motion-line" aria-hidden="true">{revealLetters("A few good places", "destinations-one")}</span><br className="mobile-break" /> <span className="home-motion-line" aria-hidden="true">{revealLetters("to get lost.", "destinations-two")}</span></h2>
            </div>
            <a className="text-link" href="/destinations">All destinations <span aria-hidden="true">↗</span></a>
          </div>
          <div className="destination-grid">
            {DESTINATIONS.map((destination, index) => (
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

        <section className="planning-band" aria-labelledby="planning-title" data-home-depth-section>
          <div className="planning-intro" data-scroll-reveal="depth">
            <p className="eyebrow">Make the day yours</p>
            <h2 id="planning-title" data-home-letter-reveal aria-label="The small details make a trip."><span className="home-motion-line" aria-hidden="true">{revealLetters("The small details", "planning-one")}</span><br /> <span className="home-motion-line" aria-hidden="true">{revealLetters("make a trip.", "planning-two")}</span></h2>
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

        <section className="creator-section section-wrap" aria-labelledby="creator-title" data-home-depth-section>
          <div className="creator-art" data-scroll-reveal="depth" aria-hidden="true">
            <Image className="creator-photo" data-scroll-parallax src="/images/creator%20section.jpg" alt="" fill sizes="(max-width: 720px) 90vw, (max-width: 1080px) 48vw, 42vw" quality={75} />
            <div className="creator-caption"><span className="caption-dot" /> A view worth waiting for</div>
          </div>
          <div className="creator-copy" data-scroll-reveal="depth">
            <p className="eyebrow">Seen along the way</p>
            <h2 id="creator-title" data-home-letter-reveal aria-label="A local tip can change the whole trip."><span className="home-motion-line" aria-hidden="true">{revealLetters("A local tip can", "creator-one")}</span><br /> <span className="home-motion-line" aria-hidden="true">{revealLetters("change the whole trip.", "creator-two")}</span></h2>
            <p>Discover thoughtful filming ideas and practical notes from people who know these places. Every published contribution is credited to its creator.</p>
            <a className="button button-outline" href="/contribute">Share what you know <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section id="field-notes" className="field-notes-section section-wrap" aria-labelledby="field-notes-title" data-home-depth-section>
          <div className="field-notes-card">
            <div className="field-notes-intro">
              <p className="eyebrow">TripViews field notes</p>
              <h2 id="field-notes-title" data-home-letter-reveal aria-label="Every trip has a point of view."><span className="home-motion-line" aria-hidden="true">{revealLetters("Every trip has", "notes-one")}</span><br /><em className="home-motion-line" aria-hidden="true">{revealLetters("a point of view.", "notes-two")}</em></h2>
              <p>Tell us about a place that stayed with you. Share your Instagram username if you’d like a personal hello and a chance to tell us how the experience felt.</p>
              <div className="field-notes-promise"><span aria-hidden="true">✳</span><p><strong>Your voice, your choice.</strong><br />Your handle is for a possible one-time hello. It won’t appear publicly in this preview.</p></div>
            </div>
            <FieldNotesPreview />
          </div>
        </section>

        <section className="how-it-works" aria-labelledby="how-title" data-home-depth-section>
          <div className="how-heading" data-scroll-reveal="depth">
            <p className="eyebrow">A simple way to get going</p>
            <h2 id="how-title" data-home-letter-reveal aria-label="From daydream to day out."><span className="home-motion-line" aria-hidden="true">{revealLetters("From daydream to day out.", "how-title")}</span></h2>
          </div>
          <div className="steps-grid">
            <article className="step-card" data-scroll-reveal="row"><span className="step-number">01</span><span className="step-mark" aria-hidden="true">⌕</span><h3>Explore a place</h3><p>Browse mountain guides and find the details that fit your kind of trip.</p></article>
            <article className="step-card" data-scroll-reveal="row"><span className="step-number">02</span><span className="step-mark" aria-hidden="true">＋</span><h3>Save what speaks to you</h3><p>Gather places and ideas into a trip you can shape day by day.</p></article>
            <article className="step-card" data-scroll-reveal="row"><span className="step-number">03</span><span className="step-mark" aria-hidden="true">↗</span><h3>Take it with you</h3><p>Keep your plan close, open directions, and share it with your people.</p></article>
          </div>
        </section>
        <MotionHydrationSignal />
      </main>

    </>
  );
}
