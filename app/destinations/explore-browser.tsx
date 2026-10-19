"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import SlidingCapsule, { type CapsuleOption } from "../sliding-capsule";

const filters = ["All", "Popular", "Offbeat", "Uttarakhand", "Himachal"] as const;
type Filter = (typeof filters)[number];
const filterOptions: readonly CapsuleOption[] = filters.map((filter) => ({ value: filter, label: filter }));

function scrollToSearchResults() {
  const results = document.getElementById("explore-results");
  if (!results) return;

  const firstResult = results.querySelector<HTMLElement>(".explore-card");
  const target = firstResult ?? results;
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  requestAnimationFrame(() => target.scrollIntoView({ behavior, block: firstResult ? "center" : "start" }));
}

const destinations = [
  {
    slug: "kasar",
    name: "Kasar",
    region: "Kumaon · Uttarakhand",
    summary: "A quieter mountain pause, with orchard air and long views across the ridgelines.",
    image: "/images/kasar.jpg",
    tags: ["Popular", "Offbeat", "Uttarakhand"],
    snapshot: "Ridge walks · Orchard stays",
    budget: "₹1,500–2,500 / person / day",
    tone: "kasar",
  },
  {
    slug: "munsyari",
    name: "Munsyari",
    region: "Kumaon · Uttarakhand",
    summary: "A high-mountain base for broad Himalayan panoramas and unhurried days outdoors.",
    image: "/images/munsyari.jpg",
    tags: ["Offbeat", "Uttarakhand"],
    snapshot: "Big views · Day walks",
    budget: "₹1,800–3,000 / person / day",
    tone: "munsyari",
  },
  {
    slug: "jibhi",
    name: "Jibhi",
    region: "Kullu · Himachal Pradesh",
    summary: "A forest-and-river setting for slow mornings, winding lanes, and time outside.",
    image: "/images/jibhi.jpg",
    tags: ["Popular", "Himachal"],
    snapshot: "River pauses · Cedar walks",
    budget: "₹1,500–2,800 / person / day",
    tone: "jibhi",
  },
  {
    slug: "sojha",
    name: "Sojha",
    region: "Kullu · Himachal Pradesh",
    summary: "A small hillside escape surrounded by forest, open slopes, and mountain air.",
    image: "/images/sojha.jpg",
    tags: ["Offbeat", "Himachal"],
    snapshot: "Forest lanes · Quiet stays",
    budget: "₹1,400–2,600 / person / day",
    tone: "sojha",
  },
];

export default function ExploreBrowser({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery.slice(0, 60));
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const visibleDestinations = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return destinations.filter((destination) => {
      const searchableText = `${destination.name} ${destination.region} ${destination.summary} ${destination.tags.join(" ")}`.toLowerCase();
      const matchesQuery = searchableText.includes(normalizedQuery);
      const matchesFilter = activeFilter === "All" || destination.tags.includes(activeFilter);
      return matchesQuery && matchesFilter;
    });
  }, [activeFilter, query]);

  useEffect(() => {
    if (!initialQuery.trim()) return;
    scrollToSearchResults();
  }, [initialQuery]);

  return (
    <main className="explore-page">
      <section className="explore-intro" aria-labelledby="explore-title" data-scroll-reveal="depth">
        <div>
          <p className="eyebrow">A little further out</p>
          <h1 id="explore-title">Find a place<br /><em>for your next view.</em></h1>
        </div>
        <div className="explore-intro-note">
          <span className="explore-intro-mark" aria-hidden="true">↗</span>
          <p>Thoughtful destination guides, useful planning notes, and room to find your own pace.</p>
        </div>
      </section>

      <div className="demo-notice" role="note">
        <span aria-hidden="true" /> Preview content: descriptions, budget ranges, and Popular/Offbeat labels are illustrative examples, not verified travel advice.
      </div>

      <section className="explore-controls" aria-label="Search and filter destinations" data-scroll-reveal="row">
        <form className="explore-search" role="search" onSubmit={(event) => { event.preventDefault(); scrollToSearchResults(); }}>
          <label className="sr-only" htmlFor="explore-search-query">Search destinations</label>
          <svg className="explore-search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></svg>
          <input id="explore-search-query" type="search" value={query} onChange={(event) => setQuery(event.target.value.slice(0, 60))} maxLength={60} placeholder="Search destinations or landscapes" autoComplete="off" />
          {query && <button className="search-clear" type="button" onClick={() => setQuery("")}>Clear<span className="sr-only"> search</span></button>}
          <button className="search-submit" type="submit" aria-label="Search destinations" title="Search destinations">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></svg>
          </button>
        </form>
        <SlidingCapsule
          options={filterOptions}
          value={activeFilter}
          onChange={(value) => {
            if (filters.includes(value as Filter)) setActiveFilter(value as Filter);
          }}
          className="explore-filters"
          label="Filter destinations"
        />
      </section>

      <section className="explore-results" id="explore-results" aria-labelledby="results-title">
        <div className="explore-results-heading" data-scroll-reveal="row">
          <div>
            <p className="eyebrow">The first collection</p>
            <h2 id="results-title">Places to begin.</h2>
          </div>
          <p className="results-count" aria-live="polite">{visibleDestinations.length} {visibleDestinations.length === 1 ? "place" : "places"}</p>
        </div>

        {visibleDestinations.length > 0 ? (
          <div className="explore-grid">
            {visibleDestinations.map((destination) => (
              <a className={`destination-card explore-card ${destination.tone}`} data-scroll-reveal="card" href={`/destinations/${destination.slug}`} key={destination.slug}>
                <Image className="destination-photo" data-scroll-parallax src={destination.image} alt="" fill sizes="(max-width: 720px) 90vw, (max-width: 1080px) 44vw, 42vw" quality={75} />
                <span className="destination-index">0{destinations.findIndex((item) => item.slug === destination.slug) + 1} / 04</span>
                <span className="explore-card-content">
                  <span className="explore-card-region">{destination.region}</span>
                  <strong>{destination.name}</strong>
                  <span className="explore-card-description">{destination.summary}</span>
                  <span className="explore-card-snapshot"><span>PLANNING SNAPSHOT</span><span>{destination.snapshot}</span><small>{destination.budget}</small></span>
                </span>
                <span className="destination-open" aria-hidden="true">↗</span>
                <span className="sr-only">Open the {destination.name} destination guide</span>
              </a>
            ))}
          </div>
        ) : (
          <div className="explore-empty" role="status">
            <span aria-hidden="true">⌕</span>
            <h3>No places match that search.</h3>
            <p>Try another destination name or choose a different filter.</p>
            <button className="button button-outline" type="button" onClick={() => { setQuery(""); setActiveFilter("All"); }}>Clear filters <span aria-hidden="true">↗</span></button>
          </div>
        )}
      </section>

      <section className="explore-bottom-note" data-scroll-reveal="depth">
        <span className="note-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" focusable="false">
            <path d="M12 2.75 14.1 9.9 21.25 12l-7.15 2.1L12 21.25 9.9 14.1 2.75 12 9.9 9.9 12 2.75Z" />
            <path d="m19 2 .65 2.35L22 5l-2.35.65L19 8l-.65-2.35L16 5l2.35-.65L19 2Z" />
          </svg>
        </span>
        <div><strong>Good details take local knowledge.</strong><p>Access, stays, and cost notes will be checked and updated as each guide is completed.</p></div>
      </section>
    </main>
  );
}
