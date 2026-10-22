"use client";

import Image from "next/image";
import { useState } from "react";

const sharedDays = [
  { title: "The road into the hills", route: "Delhi → Kasar", stops: [{ name: "Kainchi Dham", category: "A pause along the way", time: "10:00" }, { name: "Bhadugad waterfall", category: "Waterfall stop", time: "13:30" }, { name: "Settle into Kasar", category: "Easy evening", time: "17:00" }] },
  { title: "A slower kind of morning", route: "Kasar · a gentle loop", stops: [{ name: "Kasardevi Temple", category: "Must-visit", time: "08:30" }, { name: "Lunch with a valley view", category: "Café pause", time: "12:30" }, { name: "Golden-hour ridge walk", category: "Viewpoint", time: "16:45" }] },
  { title: "One last look at the mountains", route: "Kasar → Delhi", stops: [{ name: "A quiet sunrise viewpoint", category: "Photo spot", time: "06:15" }, { name: "The drive home", category: "Along the route", time: "09:00" }] },
];

export default function SharedTripPreview() {
  const [opened, setOpened] = useState(false);
  const [notice, setNotice] = useState("");

  return (
    <div className="shared-trip-content">
      <header className="shared-trip-hero">
        <div className="shared-trip-hero-image"><Image src="/images/kasar.jpg" alt="Mountain landscape near Kasar" fill priority sizes="(max-width: 680px) 100vw, 62vw" /><div className="shared-trip-image-shade" /><span className="shared-trip-photo-note">A few slow days in the hills</span></div>
        <div className="shared-trip-hero-copy"><p className="eyebrow">A little plan, passed along</p><h1>Some days are better <em>shared.</em></h1><p>Your friend put together a few mountain days around Kasar. Take a look, then make a copy to shape your own.</p><div className="shared-trip-meta"><span>UTTARAKHAND</span><i /><span>3 DAYS</span><i /><span>1 TRAVELER</span></div></div>
      </header>

      <div className="shared-trip-demo-note" role="note"><span aria-hidden="true">✳</span><p><strong>Shared trip experience · demo only</strong><br />This is a public example, not someone's real trip. In the finished app, you'll need to sign in to view an active shared trip. This preview has no authentication, share token, or saved data.</p></div>

      {!opened ? <section className="shared-trip-gate" aria-labelledby="shared-trip-gate-title"><div className="shared-trip-gate-icon" aria-hidden="true">↗</div><div className="shared-trip-gate-copy"><p className="eyebrow">A trip from a friend</p><h2 id="shared-trip-gate-title">Ready to see the little details?</h2><p>Real shared itineraries will ask you to sign in first. You can open this sample to preview the read-only trip page.</p><div className="shared-trip-actions"><button type="button" className="shared-trip-open-button" onClick={() => { setOpened(true); setNotice(""); }}>Open read-only demo <span aria-hidden="true">↗</span></button><button type="button" className="shared-trip-signin-button" onClick={() => setNotice("The sign-in and account screen is planned next. No sign-in has happened in this demo.")}>Sign in <span aria-hidden="true">→</span></button></div>{notice && <p className="shared-trip-notice" role="status">{notice}</p>}</div><div className="shared-trip-lock-card"><span aria-hidden="true">◇</span><strong>3 easygoing days</strong><small>Route notes · places · rough budget</small><div><i /><i /><i /></div><small>Read-only · sample view</small></div></section> : <>
        <section className="shared-trip-summary"><div><p className="eyebrow">A friend’s little escape</p><h2>A few slow days in Kasar</h2><p>Village paths, temple bells, waterfalls and the kind of views that ask you to stay a little longer.</p></div><span className="shared-trip-readonly">◇ &nbsp; READ-ONLY PLAN</span></section>

        <div className="shared-trip-layout"><section className="shared-trip-days" aria-labelledby="shared-trip-days-heading"><div className="shared-trip-section-heading"><div><p className="eyebrow">The route, at an easy pace</p><h2 id="shared-trip-days-heading">Three days to wander</h2></div><button className="shared-trip-back-to-gate" type="button" onClick={() => { setOpened(false); setNotice(""); }}>← Back</button></div>{sharedDays.map((day, index) => <article className="shared-trip-day" key={day.title}><header><span>DAY {String(index + 1).padStart(2, "0")}</span><h3>{day.title}</h3><p>{day.route}</p></header><ol>{day.stops.map((stop) => <li key={stop.name}><span className="shared-trip-stop-dot" aria-hidden="true">✦</span><div><p>{stop.category}</p><h4>{stop.name}</h4></div><time>{stop.time}</time></li>)}</ol></article>)}</section>

          <aside className="shared-trip-aside"><section className="shared-trip-budget"><p className="eyebrow">A gentle estimate</p><h2>Room for the little things.</h2><p className="shared-trip-total">₹18,600 <span>approx. · 1 traveler · bus/train</span></p><dl><div><dt>Travel</dt><dd>₹4,200</dd></div><div><dt>Stay · 2 nights</dt><dd>₹6,000</dd></div><div><dt>Food</dt><dd>₹3,000</dd></div><div><dt>Local visits &amp; extras</dt><dd>₹5,400</dd></div></dl><p className="shared-trip-budget-note">Illustrative demo figures, not a quote.</p></section><section className="shared-trip-copy-card"><span aria-hidden="true">✧</span><p className="eyebrow">Make it your own</p><h2>Keep the idea. Change the details.</h2><p>In the finished app, add a separate copy to your account and make it yours. The original stays read-only.</p><button type="button" onClick={() => setNotice("The account and copy flow is a prototype only. Nothing was saved or copied.")}>Add to My Trips <span aria-hidden="true">↗</span></button>{notice && <p className="shared-trip-notice" role="status">{notice}</p>}</section><p className="shared-trip-credit">Sample content created for TripViews. Place and cost details are illustrative.</p></aside></div>
      </>}
    </div>
  );
}
