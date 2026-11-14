"use client";

import { useState, type FormEvent } from "react";
import styles from "./contribute.module.css";

const destinations = ["Kasar", "Munsyari", "Jibhi", "Sojha", "Beyond these places"];
const maxTitle = 72;
const maxDetails = 1200;
const maxCredit = 48;

type ContributionKind = "place" | "tip";

export default function ContributionForm() {
  const [kind, setKind] = useState<ContributionKind>("place");
  const [destination, setDestination] = useState("");
  const [otherPlace, setOtherPlace] = useState("");
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [credit, setCredit] = useState("");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(false);

  function clearDraft() {
    setKind("place");
    setDestination("");
    setOtherPlace("");
    setTitle("");
    setDetails("");
    setCredit("");
    setError("");
    setPreview(false);
  }

  function showPreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!destination || (destination === "Beyond these places" && !otherPlace.trim())) return setError("Choose or name the place or region your note is about.");
    if (!title.trim()) return setError("Add a short title so travelers know what this note covers.");
    if (!details.trim()) return setError("Add a little detail before previewing your note.");
    if (title.trim().length > maxTitle || details.trim().length > maxDetails || credit.trim().length > maxCredit) {
      return setError("One of the fields is over its character limit.");
    }

    setPreview(true);
  }

  return (
    <div className={styles.composerColumn}>
      <form className={styles.form} onSubmit={showPreview} noValidate>
        <div className={styles.formHeader}>
          <div>
            <p className={styles.kicker}>Your contribution</p>
            <h2>Share what you found.</h2>
          </div>
          <span className={styles.previewBadge}>Preview only</span>
        </div>

        <fieldset className={styles.kindFieldset}>
          <legend>What would you like to share?</legend>
          <div className={styles.kindOptions}>
            <button type="button" className={`${styles.kindOption} ${kind === "place" ? styles.selected : ""}`} aria-pressed={kind === "place"} onClick={() => { setKind("place"); setPreview(false); }}>
              <span className={styles.kindIcon} aria-hidden="true">01</span>
              <span><strong>A place</strong><small>A spot worth finding</small></span>
            </button>
            <button type="button" className={`${styles.kindOption} ${kind === "tip" ? styles.selected : ""}`} aria-pressed={kind === "tip"} onClick={() => { setKind("tip"); setPreview(false); }}>
              <span className={styles.kindIcon} aria-hidden="true">02</span>
              <span><strong>A practical tip</strong><small>A detail that helps</small></span>
            </button>
          </div>
        </fieldset>

        <fieldset className={styles.destinationFieldset}>
          <legend>Which place is this about?</legend>
          <div className={styles.destinationOptions}>
            {destinations.map((item) => <button type="button" key={item} className={`${styles.destinationOption} ${destination === item ? styles.destinationSelected : ""}`} aria-pressed={destination === item} onClick={() => { setDestination(item); if (item !== "Beyond these places") setOtherPlace(""); setPreview(false); setError(""); }}>
              {item}
            </button>)}
          </div>
        </fieldset>
        {destination === "Beyond these places" && <label className={styles.field}>
          <span>Name the place or region</span>
          <input value={otherPlace} maxLength={72} onChange={(event) => { setOtherPlace(event.target.value); setPreview(false); setError(""); }} placeholder="Place, nearby town, or region" />
          <small>{otherPlace.length}/72</small>
        </label>}

        <label className={styles.field}>
          <span>{kind === "place" ? "Place name or note title" : "Tip title"}</span>
          <input required aria-required="true" value={title} maxLength={maxTitle} onChange={(event) => { setTitle(event.target.value); setPreview(false); setError(""); }} placeholder={kind === "place" ? "A quiet turn above the village" : "The best hour for the riverside path"} />
          <small>{title.length}/{maxTitle}</small>
        </label>

        <label className={`${styles.field} ${styles.detailsField}`}>
          <span>What should another traveler know?</span>
          <textarea required aria-required="true" value={details} maxLength={maxDetails} onChange={(event) => { setDetails(event.target.value); setPreview(false); setError(""); }} placeholder="Share a helpful detail, how to find it, or what you wish you had known." rows={5} />
          <small>{details.length}/{maxDetails}</small>
        </label>

        <label className={styles.field}>
          <span>Credit name <em>optional</em></span>
          <input value={credit} maxLength={maxCredit} onChange={(event) => { setCredit(event.target.value); setPreview(false); setError(""); }} placeholder="How you would like to be credited" />
          <small>{credit.length}/{maxCredit}</small>
        </label>
        <p className={styles.formNote}><span aria-hidden="true">i</span> Keep personal contact details out of the note. Attribution and publication choices will be confirmed before real submissions are enabled.</p>

        {error && <p className={styles.error} role="alert">{error}</p>}
        <div className={styles.actions}>
          <button className={styles.previewButton} type="submit">Preview contribution <span aria-hidden="true">↗</span></button>
          <button className={styles.clearButton} type="button" onClick={clearDraft}>Clear draft</button>
        </div>
      </form>

      {preview && (
        <section className={styles.result} aria-live="polite">
          <div className={styles.resultTopline}><p className={styles.kicker}>Your note, at a glance</p><span>Not submitted</span></div>
          <p className={styles.resultMeta}>{kind === "place" ? "PLACE NOTE" : "PRACTICAL TIP"} · {destination === "Beyond these places" ? otherPlace.trim() : destination}</p>
          <h3>{title.trim()}</h3>
          <p className={styles.resultBody}>{details.trim()}</p>
          {credit.trim() && <p className={styles.credit}>Credit: {credit.trim()}</p>}
          <p className={styles.resultFootnote}>Preview only · Sign-in and submission are not connected. Nothing has been sent or saved.</p>
        </section>
      )}
    </div>
  );
}
