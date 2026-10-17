"use client";

import { useState, type FormEvent } from "react";
import { departureCities, demoBudgetRates, type BudgetDestinationSlug, type BudgetOrigin, type DestinationBudgetRates } from "./budget-rates";

const origins = departureCities;
type Origin = BudgetOrigin;

type CostBreakdown = {
  travel: number;
  stay: number;
  food: number;
  adventure: number;
  total: number;
};

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function isDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day;
}

function dateDifference(start: string, end: string): number | null {
  if (!isDate(start) || !isDate(end)) return null;
  const startTime = Date.parse(`${start}T00:00:00Z`);
  const endTime = Date.parse(`${end}T00:00:00Z`);
  return Math.round((endTime - startTime) / 86_400_000);
}

function addDays(value: string, days: number): string {
  if (!isDate(value)) return "";
  const date = new Date(`${value}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function formatDate(value: string): string {
  if (!isDate(value)) return "Select a date";
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T12:00:00Z`));
}

function GlassDatePicker({ label, name, value, min, max, onChange }: { label: string; name: string; value: string; min?: string; max?: string; onChange: (value: string) => void }) {
  const [month, setMonth] = useState("2026-01");
  const monthValue = month;
  const [year, monthNumber] = monthValue.split("-").map(Number);
  const firstDay = new Date(Date.UTC(year, monthNumber - 1, 1));
  const daysInMonth = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const calendarCells = [...Array(firstDay.getUTCDay()).fill(null), ...Array.from({ length: daysInMonth }, (_, index) => index + 1)];
  while (calendarCells.length % 7) calendarCells.push(null);
  const monthLabel = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" }).format(firstDay);

  function shiftMonth(offset: number) {
    const next = new Date(Date.UTC(year, monthNumber - 1 + offset, 1));
    setMonth(`${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, "0")}`);
  }

  return (
    <div className="budget-field">
      <span>{label}</span>
      <input type="hidden" name={name} value={value} />
      <details className="budget-date-picker" onToggle={(event) => {
        if (event.currentTarget.open) setMonth(value.slice(0, 7) || min?.slice(0, 7) || new Date().toISOString().slice(0, 7));
      }}>
        <summary aria-label={`${label}: ${formatDate(value)}`}>
          <span className={value ? "" : "is-placeholder"}>{formatDate(value)}</span>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="15" rx="3" /><path d="M8 3.5v4M16 3.5v4M3.5 10h17" /></svg>
        </summary>
        <div className="budget-calendar" role="dialog" aria-label={`${label} calendar`}>
          <div className="budget-calendar-heading">
            <button type="button" aria-label="Previous month" onClick={() => shiftMonth(-1)}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></button>
            <strong>{monthLabel}</strong>
            <button type="button" aria-label="Next month" onClick={() => shiftMonth(1)}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button>
          </div>
          <div className="budget-calendar-grid" aria-label="Calendar dates">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => <span className="budget-calendar-weekday" key={`${day}-${index}`}>{day}</span>)}
            {calendarCells.map((day, index) => {
              if (!day) return <span className="budget-calendar-empty" key={`empty-${index}`} aria-hidden="true" />;
              const date = `${monthValue}-${String(day).padStart(2, "0")}`;
              const disabled = Boolean((min && date < min) || (max && date > max));
              return <button type="button" aria-label={formatDate(date)} aria-pressed={date === value} disabled={disabled} className={date === value ? "is-selected" : ""} key={date} onClick={(event) => { onChange(date); event.currentTarget.closest("details")?.removeAttribute("open"); }}>{day}</button>;
            })}
          </div>
          <p className="budget-calendar-hint">{value ? `Selected · ${formatDate(value)}` : "Choose a day for your trip"}</p>
        </div>
      </details>
    </div>
  );
}

function GlassOriginPicker({ value, onChange }: { value: Origin; onChange: (value: Origin) => void }) {
  return (
    <div className="budget-field">
      <span>From</span>
      <input type="hidden" name="origin" value={value} />
      <details className="budget-origin-picker">
        <summary aria-label={`Departure city: ${value}`}>
          <span>{value}</span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg>
        </summary>
        <div className="budget-origin-menu" role="listbox" aria-label="Departure city">
          {origins.map((place) => <button type="button" role="option" aria-selected={value === place} key={place} onClick={(event) => { onChange(place); event.currentTarget.closest("details")?.removeAttribute("open"); }}>{place}<span>{value === place ? "✓" : ""}</span></button>)}
        </div>
      </details>
    </div>
  );
}

function makeBreakdown(travel: number, ratesForStay: DestinationBudgetRates, days: number, nights: number): CostBreakdown {
  const stay = ratesForStay.stayPerNight * nights;
  const food = ratesForStay.foodPerDay * days;
  const adventure = ratesForStay.adventurePerDay * days;
  return { travel, stay, food, adventure, total: travel + stay + food + adventure };
}

function CostColumn({ title, note, costs }: { title: string; note: string; costs: CostBreakdown }) {
  return (
    <article className="budget-cost-column">
      <header className="budget-cost-heading">
        <div><span className="budget-cost-mark" aria-hidden="true">✳</span><h3>{title}</h3><p>{note}</p></div>
        <div className="budget-total"><strong>{money.format(costs.total)}</strong><span>estimated total</span></div>
      </header>
      <dl className="budget-cost-list">
        <div><dt>Travel</dt><dd>{money.format(costs.travel)}</dd></div>
        <div><dt>Stay</dt><dd>{money.format(costs.stay)}</dd></div>
        <div><dt>Food</dt><dd>{money.format(costs.food)}</dd></div>
        <div><dt>Adventure &amp; activities</dt><dd>{money.format(costs.adventure)}</dd></div>
      </dl>
      <p className="budget-per-person">For 1 person · demo estimate</p>
    </article>
  );
}

export default function BudgetCalculator({ destinationSlug, destinationName }: { destinationSlug: BudgetDestinationSlug; destinationName: string }) {
  const [origin, setOrigin] = useState<Origin>("Delhi");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [error, setError] = useState("");
  const [estimate, setEstimate] = useState<{ bus: CostBreakdown; ownVehicle: CostBreakdown; days: number; nights: number; origin: Origin; revision: number } | null>(null);
  const [revision, setRevision] = useState(0);

  const nights = dateDifference(departureDate, returnDate);
  const days = nights === null || nights < 0 ? null : nights + 1;
  const maxReturnDate = departureDate ? addDays(departureDate, 30) : undefined;

  function clearEstimate() {
    setEstimate(null);
    setError("");
  }

  function resetCalculator() {
    setOrigin("Delhi");
    setDepartureDate("");
    setReturnDate("");
    setEstimate(null);
    setError("");
  }

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const fields = new FormData(event.currentTarget);
    const submittedOrigin = fields.get("origin");
    const submittedDeparture = fields.get("departureDate");
    const submittedReturn = fields.get("returnDate");
    const selectedOrigin = typeof submittedOrigin === "string" ? submittedOrigin : "";
    const startDate = typeof submittedDeparture === "string" ? submittedDeparture : "";
    const endDate = typeof submittedReturn === "string" ? submittedReturn : "";
    const guideRates = demoBudgetRates[destinationSlug];
    const tripNights = dateDifference(startDate, endDate);
    if (!origins.includes(selectedOrigin as Origin)) {
      setError("Choose one of the available departure cities.");
      setEstimate(null);
      return;
    }
    if (tripNights === null || tripNights < 0) {
      setError("Choose valid departure and return dates.");
      setEstimate(null);
      return;
    }
    if (tripNights > 30) {
      setError("For this demo, choose a trip of 30 nights or fewer.");
      setEstimate(null);
      return;
    }

    const tripDays = tripNights + 1;
    const nextRevision = revision + 1;
    setRevision(nextRevision);
    setOrigin(selectedOrigin as Origin);
    setDepartureDate(startDate);
    setReturnDate(endDate);
    setEstimate({
      bus: makeBreakdown(guideRates.bus[selectedOrigin as Origin], guideRates, tripDays, tripNights),
      ownVehicle: makeBreakdown(guideRates.ownVehicle[selectedOrigin as Origin], guideRates, tripDays, tripNights),
      days: tripDays,
      nights: tripNights,
      origin: selectedOrigin as Origin,
      revision: nextRevision,
    });
  }

  return (
    <section className="budget-calculator" aria-labelledby="budget-title">
      <div className="budget-intro">
        <p className="eyebrow">A little trip planning</p>
        <h2 id="budget-title">A rough budget, <em>your way.</em></h2>
        <p>Choose a starting point and dates to compare two simple travel ideas.</p>
      </div>

      <form className={`budget-form${estimate ? " has-budget-results" : ""}`} onSubmit={calculate}>
        <GlassOriginPicker value={origin} onChange={(place) => { setOrigin(place); clearEstimate(); }} />
        <label className="budget-field">
          <span>To</span>
          <input value={destinationName} readOnly aria-readonly="true" />
        </label>
        <GlassDatePicker label="Depart" name="departureDate" value={departureDate} onChange={(value) => { setDepartureDate(value); clearEstimate(); }} />
        <GlassDatePicker label="Return" name="returnDate" value={returnDate} min={departureDate || undefined} max={maxReturnDate} onChange={(value) => { setReturnDate(value); clearEstimate(); }} />
        <div className="budget-field budget-people" aria-label="One person selected">
          <span>Travelers</span>
          <div className="budget-person-value"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="7.5" r="3.2" /><path d="M5.8 20v-1.2a6.2 6.2 0 0 1 12.4 0V20z" /></svg>1 person</div>
        </div>
        <button className="budget-submit" type="submit" aria-label="Calculate approximate trip budget" title="Calculate approximate trip budget">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.2 4.2" /></svg>
        </button>
        <button className="budget-reset" type="button" onClick={resetCalculator} aria-label="Reset trip budget calculator" title="Reset calculator">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 10a7.6 7.6 0 0 1 13.1-3.8L20 8.5" /><path d="M20 4.5v4h-4" /><path d="M19.5 14a7.6 7.6 0 0 1-13.1 3.8L4 15.5" /><path d="M4 19.5v-4h4" /></svg>
        </button>
        <p className="budget-duration" aria-live="polite">
          <span aria-hidden="true">◷</span>
          {days !== null ? `${days} ${days === 1 ? "day" : "days"} · ${nights} ${nights === 1 ? "night" : "nights"}` : departureDate ? "Choose a return date to see trip length" : "Your trip length will appear here"}
        </p>
      </form>

      {error && <p className="budget-error" role="alert">{error}</p>}

      {estimate && (
        <section className="budget-results" key={estimate.revision} aria-label={`Demo trip budget for ${destinationName}`} aria-live="polite">
          <div className="budget-results-heading">
            <div><p className="eyebrow">A first estimate</p><h3>{estimate.days} {estimate.days === 1 ? "day" : "days"} in {destinationName}</h3></div>
            <span className="budget-trip-meta">{estimate.nights} {estimate.nights === 1 ? "night" : "nights"}<i aria-hidden="true">·</i>1 person<i aria-hidden="true">·</i>from {estimate.origin}</span>
          </div>
          <div className="budget-options">
            <CostColumn title="By bus" note="Public transport estimate" costs={estimate.bus} />
            <CostColumn title="By own vehicle" note="Fuel &amp; tolls estimate" costs={estimate.ownVehicle} />
          </div>
          <p className="budget-disclaimer">Illustrative demo amounts only. Actual fares, stays, meals, and activity prices vary by season and availability. Confirm costs locally before booking.</p>
        </section>
      )}
    </section>
  );
}
