"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import SlidingCapsule, { type CapsuleOption } from "../sliding-capsule";
import MotionHydrationSignal from "../motion-hydration-signal";
import CurvedCardsBackground from "./curved-cards-background";
import { DESTINATIONS } from "./destination-data";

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

export default function ExploreBrowser({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery.slice(0, 60));
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const visibleDestinations = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return DESTINATIONS.filter((destination) => {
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
      <div className="explore-stage">
      <div className="explore-hero">
        <CurvedCardsBackground images={DESTINATIONS.map((destination) => destination.image)} />
        <section className="explore-intro" aria-labelledby="explore-title" data-scroll-reveal="depth" data-explore-intro>
          <div className="explore-intro-copy">
            <p className="eyebrow">A little further out</p>
            <h1 id="explore-title">Find a place<br /><em>for your next view.</em></h1>
            <p className="explore-intro-lede">Thoughtful destination guides, useful planning notes, and room to find your own pace.</p>
          </div>
          <form className="explore-search" role="search" onSubmit={(event) => { event.preventDefault(); scrollToSearchResults(); }}>
            <label className="sr-only" htmlFor="explore-search-query">Search destinations</label>
            <svg className="explore-search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></svg>
            <input id="explore-search-query" type="search" value={query} onChange={(event) => setQuery(event.target.value.slice(0, 60))} maxLength={60} placeholder="Search destinations or landscapes" autoComplete="off" />
            {query && <button className="search-clear" type="button" onClick={() => setQuery("")}>Clear<span className="sr-only"> search</span></button>}
            <button className="search-submit" type="submit" aria-label="Search destinations" title="Search destinations">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></svg>
            </button>
          </form>
        </section>
      </div>

      <section className="explore-controls" aria-label="Filter destinations" data-scroll-reveal="row">
        <SlidingCapsule
          options={filterOptions}
          value={activeFilter}
          onChange={(value) => {
            if (filters.includes(value as Filter)) setActiveFilter(value as Filter);
          }}
          className="explore-filters"
          label="Filter destinations"
        />
        <p className="demo-notice" role="note"><span aria-hidden="true" /> Descriptions, budget ranges and tags are illustrative examples, not verified travel advice.</p>
      </section>
      </div>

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
              <a className="explore-card" data-scroll-reveal="card" href={`/destinations/${destination.slug}`} key={destination.slug}>
                <div className="explore-card-media">
                  <Image className="explore-card-photo" src={destination.image} alt="" fill sizes="(max-width: 720px) 90vw, (max-width: 1080px) 44vw, 28vw" quality={75} />
                  <span className="explore-card-tag">{destination.region}</span>
                </div>
                <div className="explore-card-body">
                  <div className="explore-card-heading">
                    <h2>{destination.name}</h2>
                    <span className="explore-card-open" aria-hidden="true">↗</span>
                  </div>
                  <p className="explore-card-line">{destination.descriptor}</p>
                  <p className="explore-card-description">{destination.summary}</p>
                  <div className="explore-card-footer"><span>{destination.snapshot}</span><span>{destination.budget}</span></div>
                </div>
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
        <div className="explore-bottom-copy">
          <strong>Missing a mountain town?</strong>
          <p>Send a private place suggestion with rough route notes for the editorial queue to review.</p>
        </div>
        <a className="button button-primary" href="/contribute">Suggest a destination <span aria-hidden="true">↗</span></a>
      </section>
      <MotionHydrationSignal />
    </main>
  );
}
