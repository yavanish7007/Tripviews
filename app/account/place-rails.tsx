"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const places = {
  kasar: {
    name: "Kasar",
    region: "Uttarakhand",
    note: "Orchard air · long ridgelines",
    image: "/images/kasar.jpg",
  },
  munsyari: {
    name: "Munsyari",
    region: "Uttarakhand",
    note: "Big mountain views · slow mornings",
    image: "/images/munsyari.jpg",
  },
  jibhi: {
    name: "Jibhi",
    region: "Himachal Pradesh",
    note: "Riverside trails · cedar woods",
    image: "/images/jibhi.jpg",
  },
  sojha: {
    name: "Sojha",
    region: "Himachal Pradesh",
    note: "A little closer to the clouds",
    image: "/images/sojha.jpg",
  },
} as const;

const rails = [
  { label: "RIDGELINE DAYS", direction: "left", places: [places.kasar, places.munsyari, places.sojha, places.jibhi] },
  { label: "RIVER & CEDAR", direction: "right", places: [places.jibhi, places.sojha, places.kasar, places.munsyari] },
  { label: "ROOM TO WANDER", direction: "left", places: [places.munsyari, places.kasar, places.jibhi, places.sojha] },
] as const;

function PlaceCard({ place, duplicate = false }: { place: (typeof places)[keyof typeof places]; duplicate?: boolean }) {
  return (
    <Link
      className="account-place-card"
      href={`/destinations/${place.name.toLowerCase()}`}
      aria-label={`Explore ${place.name}, ${place.region}`}
      tabIndex={duplicate ? -1 : undefined}
    >
      <Image src={place.image} alt="" fill sizes="(max-width: 820px) 30vw, 180px" />
      <span className="account-place-card-shade" aria-hidden="true" />
      <span className="account-place-card-copy">
        <small>{place.region}</small>
        <strong>{place.name}</strong>
        <span>{place.note}</span>
      </span>
      <span className="account-place-card-arrow" aria-hidden="true">↗</span>
    </Link>
  );
}

export default function AccountPlaceRails() {
  const [paused, setPaused] = useState(false);

  return (
    <section className={`account-places-panel${paused ? " is-paused" : ""}`} aria-labelledby="account-places-title">
      <header className="account-places-heading">
        <div>
          <p className="eyebrow">A few good places</p>
          <h2 id="account-places-title">Keep a view in mind.</h2>
        </div>
        <button
          className="account-rail-motion-toggle"
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </header>

      <div className="account-place-rails">
        {rails.map((rail, index) => (
          <section className="account-place-row" key={rail.label} aria-label={rail.label.toLowerCase()}>
            <div className="account-place-row-label"><span>0{index + 1}</span><p>{rail.label}</p></div>
            <div className="account-place-viewport">
              <div className={`account-place-track moves-${rail.direction}`}>
                <div className="account-place-group">
                  {rail.places.map((place) => <PlaceCard key={`${rail.label}-${place.name}`} place={place} />)}
                </div>
                <div className="account-place-group" aria-hidden="true">
                  {rail.places.map((place) => <PlaceCard key={`${rail.label}-copy-${place.name}`} place={place} duplicate />)}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
      <p className="account-places-note">A first look at the places you can make your own. Photos are temporary previews.</p>
    </section>
  );
}
