"use client";

import { useState } from "react";

type Stop = { id: number; category: string; name: string; time: string; note: string };
type Day = { id: number; title: string; date: string; from: string; to: string; stops: Stop[] };

const initialDays: Day[] = [
  { id: 1, title: "The road into the hills", date: "Day 1 · Travel day", from: "Delhi", to: "Kasar", stops: [
    { id: 11, category: "Along the route", name: "Kainchi Dham", time: "10:00", note: "Pause for darshan and tea nearby." },
    { id: 12, category: "Waterfall", name: "Bhadugad waterfall", time: "13:30", note: "A short nature stop before the final climb." },
    { id: 13, category: "Stay", name: "Check in and unwind", time: "17:00", note: "Keep the evening open after the drive." },
  ] },
  { id: 2, title: "A slower kind of morning", date: "Day 2 · Explore Kasar", from: "Kasar stay", to: "Kasar", stops: [
    { id: 21, category: "Must visit", name: "Kasardevi Temple", time: "08:30", note: "Go early for a quieter visit." },
    { id: 22, category: "Café", name: "A long lunch with a valley view", time: "12:30", note: "Choose a local café when you arrive." },
    { id: 23, category: "Viewpoint", name: "Golden-hour ridge walk", time: "16:45", note: "Leave time for the light to change." },
  ] },
  { id: 3, title: "One last look at the mountains", date: "Day 3 · Return", from: "Kasar", to: "Delhi", stops: [
    { id: 31, category: "Photo spot", name: "A quiet sunrise viewpoint", time: "06:15", note: "A flexible stop; skip it if the morning is cloudy." },
    { id: 32, category: "Along the route", name: "Start the drive home", time: "09:00", note: "Add any detours once the route is confirmed." },
  ] },
];

const stopKinds = ["Along the route", "Photo spot", "Viewpoint", "Café", "Restaurant", "Temple", "Must visit", "Other"];

export default function TripBuilderDemo() {
  const [days, setDays] = useState(initialDays);
  const [activeDay, setActiveDay] = useState(1);
  const [transport, setTransport] = useState<"public" | "own">("public");
  const day = days.find((item) => item.id === activeDay) ?? days[0];

  function updateDay(dayId: number, update: (current: Day) => Day) {
    setDays((current) => current.map((item) => item.id === dayId ? update(item) : item));
  }

  function addDay() {
    if (days.length >= 14) return;
    const nextId = Math.max(...days.map((item) => item.id)) + 1;
    const nextDay: Day = { id: nextId, title: "A day to wander", date: `Day ${days.length + 1} · Add a feeling`, from: days[days.length - 1]?.to ?? "", to: "", stops: [] };
    setDays((current) => [...current, nextDay]);
    setActiveDay(nextId);
  }

  function addStop(category: string) {
    if (day.stops.length >= 12) return;
    const nextId = Math.max(0, ...days.flatMap((item) => item.stops.map((stop) => stop.id))) + 1;
    updateDay(day.id, (current) => ({ ...current, stops: [...current.stops, { id: nextId, category, name: "", time: "", note: "" }] }));
  }

  function moveStop(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= day.stops.length) return;
    updateDay(day.id, (current) => {
      const stops = [...current.stops];
      [stops[index], stops[target]] = [stops[target], stops[index]];
      return { ...current, stops };
    });
  }

  function removeDay(dayId: number) {
    if (days.length <= 1) return;
    const next = days.filter((item) => item.id !== dayId);
    setDays(next);
    if (activeDay === dayId) setActiveDay(next[0].id);
  }

  const totalStops = days.reduce((sum, item) => sum + item.stops.length, 0);
  const travelEstimate = transport === "own" ? 8200 : 4200;
  const totalEstimate = travelEstimate + 6000 + 3000 + 5400;

  return (
    <div className="trip-builder-content">
      <section className="trip-builder-summary" aria-label="Trip overview">
        <div className="trip-builder-summary-main"><span className="trip-builder-destination">UTTARAKHAND · 3 DAYS · 1 TRAVELER</span><p>Village paths, temple bells, waterfalls and the kind of views that ask you to stay a little longer.</p></div>
        <div className="trip-builder-stats"><div><span>Days</span><strong>{days.length}</strong></div><div><span>Stops</span><strong>{totalStops}</strong></div><div><span>People</span><strong>1</strong></div></div>
      </section>

      <div className="trip-builder-grid">
        <section className="trip-builder-itinerary" aria-labelledby="builder-itinerary-heading">
          <header className="trip-builder-section-heading"><div><p className="eyebrow">Your days, gently arranged</p><h2 id="builder-itinerary-heading">The itinerary</h2></div><button className="trip-builder-add-day" type="button" onClick={addDay} disabled={days.length >= 14}>＋ Add a day</button></header>
          <div className="trip-day-tabs" role="group" aria-label="Choose a trip day">
            {days.map((item, index) => <button key={item.id} type="button" aria-pressed={activeDay === item.id} className={activeDay === item.id ? "is-active" : ""} onClick={() => setActiveDay(item.id)}><span>DAY {String(index + 1).padStart(2, "0")}</span><strong>{item.title}</strong></button>)}
          </div>

          <article className="trip-builder-day-panel">
            <div className="trip-builder-day-title"><div><span>{day.date}</span><input aria-label="Day title" maxLength={80} value={day.title} onChange={(e) => updateDay(day.id, (current) => ({ ...current, title: e.target.value }))} /></div><button type="button" className="trip-builder-remove-day" onClick={() => removeDay(day.id)} disabled={days.length <= 1}>Remove day</button></div>
            <div className="trip-builder-route"><label><span>From</span><input maxLength={80} value={day.from} onChange={(e) => updateDay(day.id, (current) => ({ ...current, from: e.target.value }))} /></label><span aria-hidden="true">→</span><label><span>To</span><input maxLength={80} value={day.to} onChange={(e) => updateDay(day.id, (current) => ({ ...current, to: e.target.value }))} /></label></div>
            <ol className="trip-builder-stop-list">{day.stops.map((stop, index) => <li className="trip-builder-stop" key={stop.id}>
              <div className="trip-builder-stop-rail"><span>{String(index + 1).padStart(2, "0")}</span>{index < day.stops.length - 1 && <i aria-hidden="true" />}</div>
              <div className="trip-builder-stop-card"><div className="trip-builder-stop-card-top"><select aria-label="Stop category" value={stop.category} onChange={(e) => updateDay(day.id, (current) => ({ ...current, stops: current.stops.map((item) => item.id === stop.id ? { ...item, category: e.target.value } : item) }))}>{stopKinds.map((kind) => <option key={kind}>{kind}</option>)}</select><div className="trip-builder-stop-actions"><button type="button" aria-label={`Move ${stop.name || "stop"} earlier`} disabled={index === 0} onClick={() => moveStop(index, -1)}>↑</button><button type="button" aria-label={`Move ${stop.name || "stop"} later`} disabled={index === day.stops.length - 1} onClick={() => moveStop(index, 1)}>↓</button><button type="button" aria-label={`Remove ${stop.name || "stop"}`} onClick={() => updateDay(day.id, (current) => ({ ...current, stops: current.stops.filter((item) => item.id !== stop.id) }))}>×</button></div></div>
                <input className="trip-builder-stop-name" aria-label="Place or activity name" placeholder="Add a place or activity" maxLength={100} value={stop.name} onChange={(e) => updateDay(day.id, (current) => ({ ...current, stops: current.stops.map((item) => item.id === stop.id ? { ...item, name: e.target.value } : item) }))} />
                <div className="trip-builder-stop-bottom"><input className="trip-builder-stop-time" aria-label="Optional visit time" inputMode="numeric" placeholder="Time · optional" maxLength={5} value={stop.time} onChange={(e) => updateDay(day.id, (current) => ({ ...current, stops: current.stops.map((item) => item.id === stop.id ? { ...item, time: e.target.value.slice(0, 5) } : item) }))} /><textarea aria-label="Private planning note" placeholder="A note for this stop…" maxLength={240} value={stop.note} onChange={(e) => updateDay(day.id, (current) => ({ ...current, stops: current.stops.map((item) => item.id === stop.id ? { ...item, note: e.target.value } : item) }))} /></div>
              </div>
            </li>)}</ol>
            <div className="trip-builder-add-stop"><span>Add a stop</span><div>{stopKinds.map((kind) => <button type="button" key={kind} onClick={() => addStop(kind)} disabled={day.stops.length >= 12}>＋ {kind}</button>)}</div></div>
          </article>
        </section>

        <aside className="trip-builder-side">
          <section className="trip-builder-budget"><p className="eyebrow">A gentle estimate</p><h2>Room for the little things.</h2><div className="trip-transport-toggle" role="group" aria-label="Choose how you will travel"><button type="button" aria-pressed={transport === "public"} className={transport === "public" ? "is-active" : ""} onClick={() => setTransport("public")}><span aria-hidden="true">↔</span> Bus / train</button><button type="button" aria-pressed={transport === "own"} className={transport === "own" ? "is-active" : ""} onClick={() => setTransport("own")}><span aria-hidden="true">⌁</span> Own vehicle</button></div><p className="trip-builder-budget-total">₹{totalEstimate.toLocaleString("en-IN")} <span>approx. · 1 traveler</span></p><dl><div><dt>{transport === "own" ? "Own vehicle · fuel & road costs" : "Bus / train travel"}</dt><dd>₹{travelEstimate.toLocaleString("en-IN")}</dd></div><div><dt>Stay · 2 nights</dt><dd>₹6,000</dd></div><div><dt>Food</dt><dd>₹3,000</dd></div><div><dt>Local visits &amp; extras</dt><dd>₹5,400</dd></div></dl><p className="trip-builder-disclaimer">Illustrative sample figures only. Own vehicle includes estimated fuel and road costs. Not a quote or booking price.</p></section>
          <section className="trip-builder-reminder"><span aria-hidden="true">✦</span><p><strong>Keep a little room in the plan.</strong><br />Mountain days can stretch in lovely ways. Times are optional, and the best pauses are sometimes unplanned.</p></section>
        </aside>
      </div>
      <div className="trip-builder-footer-note"><span aria-hidden="true">◇</span> Demo edits are temporary and visible only in this page session. Private trip saving will be added after sign-in and access controls are ready.</div>
    </div>
  );
}
