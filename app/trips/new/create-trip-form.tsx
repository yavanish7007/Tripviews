"use client";

import { useMemo, useState } from "react";

const destinations = ["Kasar", "Munsyari", "Jibhi", "Sojha"];
const origins = ["Delhi", "Lucknow", "Rishikesh"];
const categories = [
  { id: "route", label: "Along the route", mark: "↗" },
  { id: "viewpoint", label: "Photo spot / viewpoint", mark: "◌" },
  { id: "cafe", label: "Restaurant / café", mark: "⌂" },
  { id: "must-visit", label: "Must-visit / temple", mark: "✳" },
  { id: "other", label: "Other stop", mark: "+" },
] as const;
type Category = (typeof categories)[number]["id"];
type Stop = { id: number; category: Category; name: string; time: string };
type Day = { id: number; from: string; to: string; stops: Stop[] };

function makeDay(id: number, from = "", to = ""): Day {
  return { id, from, to, stops: [] };
}

function dayCount(start: string, end: string) {
  if (!start || !end) return 0;
  const days = Math.floor((Date.parse(`${end}T00:00:00`) - Date.parse(`${start}T00:00:00`)) / 86_400_000) + 1;
  return days > 0 ? days : 0;
}

function formatDate(value: string) {
  if (!value) return "Dates not set";
  return new Date(`${value}T12:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function CreateTripForm() {
  const [title, setTitle] = useState("");
  const [destination, setDestination] = useState("");
  const [origin, setOrigin] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [days, setDays] = useState<Day[]>([makeDay(1)]);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(false);

  const datedDays = dayCount(startDate, endDate);
  const visibleDayCount = Math.min(datedDays || days.length, 30);
  const visibleDays = useMemo(() => days.slice(0, visibleDayCount), [days, visibleDayCount]);

  function resizeForDates(nextStart: string, nextEnd: string) {
    const count = Math.min(dayCount(nextStart, nextEnd), 30);
    if (count > 0) {
      setDays((current) => Array.from({ length: Math.max(count, current.length) }, (_, i) => current[i] ?? makeDay(i + 1)));
    }
    setStartDate(nextStart);
    setEndDate(nextEnd);
    setPreview(false);
    setError("");
  }

  function updateDay(dayId: number, update: (day: Day) => Day) {
    setDays((current) => current.map((day) => day.id === dayId ? update(day) : day));
    setPreview(false);
  }

  function addStop(dayId: number, category: Category) {
    updateDay(dayId, (day) => ({ ...day, stops: [...day.stops, { id: Date.now() + Math.random(), category, name: "", time: "" }] }));
  }

  function clearForm() {
    setTitle(""); setDestination(""); setOrigin(""); setStartDate(""); setEndDate("");
    setTravelers(1); setDays([makeDay(1)]); setError(""); setPreview(false);
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return setError("Give this trip a name before continuing.");
    if (!destination) return setError("Choose the main destination for this trip.");
    if ((startDate && !endDate) || (!startDate && endDate)) return setError("Choose both dates, or leave both dates empty.");
    if (startDate && endDate && datedDays < 1) return setError("The return date must be the same day or later than the start date.");
    if (datedDays > 30) return setError("This preview supports up to 30 itinerary days.");
    for (const [dayIndex, day] of visibleDays.entries()) {
      for (const stop of day.stops) {
        if (!stop.name.trim()) return setError(`Add a place name or remove the empty stop on Day ${dayIndex + 1}.`);
        if (stop.name.trim().length > 100) return setError("Place names can be up to 100 characters.");
        if (stop.time && !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(stop.time)) return setError("Use a valid time in 24-hour format, such as 09:30, or leave it empty.");
      }
    }
    setError(""); setPreview(true);
  }

  return (
    <div className="trip-create-layout">
      <form className="trip-create-form" onSubmit={submit} noValidate>
        <div className="trip-create-form-heading">
          <div><p className="eyebrow">Your trip, your pace</p><h2>Start with the essentials</h2></div>
          <span className="trip-create-step">01 <i>/ a first draft</i></span>
        </div>

        <label className="trip-create-field trip-create-title-field">
          <span>Trip name <i>required</i></span>
          <input value={title} onChange={(e) => { setTitle(e.target.value.slice(0, 80)); setPreview(false); }} maxLength={80} placeholder="A slow weekend in the hills" />
        </label>

        <fieldset className="trip-create-destination-field">
          <legend>Main destination <i>required</i></legend>
          <div className="trip-create-destinations">
            {destinations.map((place, i) => <button key={place} type="button" aria-pressed={destination === place} className={`trip-create-destination${destination === place ? " is-selected" : ""}`} onClick={() => { setDestination(place); setDays((current) => current.map((day, index) => index === 0 ? { ...day, to: place } : day)); setPreview(false); }}><span className="trip-create-destination-index">0{i + 1} · UTTARAKHAND / HIMALAYA</span><strong>{place}</strong>{destination === place && <span className="trip-create-check" aria-hidden="true">✓</span>}</button>)}
          </div>
        </fieldset>

        <div className="trip-create-fields-row">
          <label className="trip-create-field"><span>Starting from <i>optional</i></span>
            <select value={origin} onChange={(e) => { setOrigin(e.target.value); setDays((current) => current.map((day, index) => index === 0 ? { ...day, from: e.target.value } : day)); setPreview(false); }}>
              <option value="">Choose a city</option>{origins.map((city) => <option key={city} value={city}>{city}</option>)}
            </select>
          </label>
          <div className="trip-create-field"><span>Travelers <i>for this preview</i></span><div className="trip-create-stepper"><button type="button" aria-label="Remove one traveler" disabled={travelers <= 1} onClick={() => setTravelers((n) => Math.max(1, n - 1))}>−</button><output>{travelers} <span>{travelers === 1 ? "person" : "people"}</span></output><button type="button" aria-label="Add one traveler" disabled={travelers >= 12} onClick={() => setTravelers((n) => Math.min(12, n + 1))}>+</button></div></div>
        </div>

        <div className="trip-create-fields-row trip-create-date-row">
          <label className="trip-create-field"><span>Start date <i>optional</i></span><input type="date" value={startDate} onChange={(e) => resizeForDates(e.target.value, endDate)} /></label>
          <label className="trip-create-field"><span>End date <i>optional</i></span><input type="date" value={endDate} min={startDate || undefined} onChange={(e) => resizeForDates(startDate, e.target.value)} /></label>
        </div>

        <section className="trip-itinerary" aria-labelledby="trip-itinerary-title">
          <div className="trip-itinerary-heading"><div><p className="eyebrow">Make room for the in-between</p><h3 id="trip-itinerary-title">Plan it day by day</h3><p>Add a route, then drop in places in the order you want to visit them.</p></div><span className="trip-itinerary-count">{visibleDayCount} {visibleDayCount === 1 ? "day" : "days"}</span></div>
          {visibleDays.map((day, index) => <article className="trip-day-card" key={day.id}>
            <header className="trip-day-card-heading"><div><span className="trip-day-number">DAY {String(index + 1).padStart(2, "0")}</span><h4>{startDate && new Date(`${startDate}T12:00:00`).getTime() + index * 86_400_000 <= new Date(`${endDate}T12:00:00`).getTime() ? formatDate(new Date(new Date(`${startDate}T12:00:00`).getTime() + index * 86_400_000).toISOString().slice(0, 10)) : "A day to wander"}</h4></div><span className="trip-day-stop-count">{day.stops.length} {day.stops.length === 1 ? "stop" : "stops"}</span></header>
            <div className="trip-route-fields"><label><span>From</span><input maxLength={80} value={day.from} placeholder={index === 0 ? (origin || "Starting point") : "Previous stop"} onChange={(e) => updateDay(day.id, (d) => ({ ...d, from: e.target.value }))} /></label><span className="trip-route-arrow" aria-hidden="true">→</span><label><span>To</span><input maxLength={80} value={day.to} placeholder={index === 0 ? (destination || "Destination") : "Where the day ends"} onChange={(e) => updateDay(day.id, (d) => ({ ...d, to: e.target.value }))} /></label></div>
            {day.stops.length > 0 && <ol className="trip-stop-list">{day.stops.map((stop, stopIndex) => { const kind = categories.find((item) => item.id === stop.category)!; return <li className="trip-stop-item" key={stop.id}><span className="trip-stop-order">{String(stopIndex + 1).padStart(2, "0")}</span><div className="trip-stop-inputs"><span className="trip-stop-category">{kind.mark} {kind.label}</span><input aria-label={`${kind.label} place name`} maxLength={100} value={stop.name} placeholder={stop.category === "route" ? "e.g. Kainchi Dham, Bhadugad waterfall" : stop.category === "viewpoint" ? "e.g. sunrise point or a photo spot" : stop.category === "cafe" ? "e.g. a local café or restaurant" : stop.category === "must-visit" ? "e.g. temple or must-visit place" : "Add a place name"} onChange={(e) => updateDay(day.id, (d) => ({ ...d, stops: d.stops.map((s) => s.id === stop.id ? { ...s, name: e.target.value } : s) }))} /><div className="trip-stop-meta"><label><span>Visit time <i>optional · 24-hour</i></span><input aria-label="Optional visit time" inputMode="numeric" placeholder="09:30" maxLength={5} value={stop.time} onChange={(e) => updateDay(day.id, (d) => ({ ...d, stops: d.stops.map((s) => s.id === stop.id ? { ...s, time: e.target.value.slice(0, 5) } : s) }))} /></label><button type="button" className="trip-stop-remove" aria-label={`Remove ${kind.label} stop`} onClick={() => updateDay(day.id, (d) => ({ ...d, stops: d.stops.filter((s) => s.id !== stop.id) }))}>Remove</button></div></div></li>; })}</ol>}
            <div className="trip-add-stop-row"><span>Add a stop</span>{categories.map((item) => <button type="button" key={item.id} onClick={() => addStop(day.id, item.id)}><span aria-hidden="true">{item.mark}</span>{item.label}</button>)}</div>
          </article>)}
          {!datedDays && <button className="trip-add-day" type="button" disabled={days.length >= 30} onClick={() => setDays((current) => [...current, makeDay(current.length + 1, current[current.length - 1]?.to || "", destination)])}>＋ Add another day</button>}
          {datedDays > 0 && datedDays < days.length && <p className="trip-create-form-note"><span aria-hidden="true">✦</span> Your extra day plans are kept in this preview and will reappear if you extend the date range.</p>}
        </section>

        {error && <p className="trip-create-error" role="alert">{error}</p>}
        <p className="trip-create-form-note"><span aria-hidden="true">✦</span> This is a private, non-saving preview on this device. Nothing is sent or stored.</p>
        <div className="trip-create-actions"><button className="trip-create-submit" type="submit">Preview this itinerary <span aria-hidden="true">↗</span></button><button className="trip-create-clear" type="button" onClick={clearForm}>Clear draft</button></div>
      </form>

      <aside className="trip-create-aside">
        {preview ? <section className="trip-create-result" aria-live="polite"><p className="eyebrow">Your first draft</p><h3>{title.trim()}</h3><dl><div><dt>Main destination</dt><dd>{destination}</dd></div><div><dt>Starting from</dt><dd>{origin || "Not set"}</dd></div><div><dt>Travelers</dt><dd>{travelers}</dd></div><div><dt>Dates</dt><dd>{formatDate(startDate)}{endDate && startDate !== endDate ? ` – ${formatDate(endDate)}` : ""}</dd></div><div><dt>Itinerary</dt><dd>{visibleDays.length} {visibleDays.length === 1 ? "day" : "days"} · {visibleDays.reduce((sum, day) => sum + day.stops.length, 0)} stops</dd></div></dl><div className="trip-preview-days">{visibleDays.map((day, index) => <div key={day.id}><strong>Day {index + 1}</strong>{day.stops.length ? <ul>{day.stops.map((stop) => <li key={stop.id}>{stop.name.trim()}{stop.time ? ` · ${stop.time}` : ""}</li>)}</ul> : <span>No stops added</span>}</div>)}</div><p className="trip-create-result-note">Illustrative preview only. This draft has not been saved.</p></section> : <section className="trip-create-aside-card"><span className="trip-create-aside-mark" aria-hidden="true">✳</span><p className="eyebrow">A note for the road</p><h2>Let the day find its own rhythm.</h2><p>Put the must-sees in, leave a little space between them, and add a time only when it helps.</p><div className="trip-create-progress"><span className="is-active">01 · Name it</span><i /><span className="is-active">02 · Add your days</span></div></section>}
      </aside>
    </div>
  );
}
