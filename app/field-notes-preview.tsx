"use client";

import { useState, type FormEvent } from "react";

const destinations = ["Kasar", "Munsyari", "Jibhi", "Sojha"] as const;

type FieldNote = {
  instagramHandle: string;
  destination: string;
  note: string;
};

export default function FieldNotesPreview() {
  const [instagramHandle, setInstagramHandle] = useState("");
  const [destination, setDestination] = useState("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("");
  const [statusTone, setStatusTone] = useState<"reminder" | "warm" | "">("");
  const [preview, setPreview] = useState<FieldNote | null>(null);

  function previewSubmission() {
    setPreview({
      instagramHandle: instagramHandle.trim().replace(/^@/, "") || "yourhandle",
      destination: destination || "A place to be discovered",
      note: note.trim() || "A little story is waiting to be told…",
    });
    setStatus("Here’s how your field note will look. You can keep editing it anytime.");
    setStatusTone("");
  }

  function submitNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!consent) {
      setStatus("The tiny checkbox is the bouncer here — give it a tick so your note can get in. 😄");
      setStatusTone("reminder");
      return;
    }

    setPreview({ instagramHandle: instagramHandle.trim().replace(/^@/, ""), destination, note: note.trim() });
    setStatus("That’s a lovely note — thanks for sharing a little piece of your trip with us. This is still a preview, so nothing has been saved or sent. 🌿");
    setStatusTone("warm");
  }

  function clearForm() {
    setInstagramHandle("");
    setDestination("");
    setNote("");
    setConsent(false);
    setPreview(null);
    setStatus("");
    setStatusTone("");
  }

  return (
    <form className="field-notes-form" onSubmit={submitNote}>
      <div className="field-notes-preview-notice" role="note">
        <span aria-hidden="true">i</span>
        <p><strong>Preview only.</strong> Use sample details; this form is not connected to storage or Instagram yet.</p>
      </div>

      <label className="field-notes-label" htmlFor="field-notes-instagram">Your Instagram username</label>
      <div className="field-notes-handle-wrap"><span aria-hidden="true">@</span><input id="field-notes-instagram" type="text" value={instagramHandle} onChange={(event) => setInstagramHandle(event.target.value)} placeholder="yourhandle" maxLength={31} pattern="@?[A-Za-z0-9._]{1,30}" title="Use 1–30 letters, numbers, periods, or underscores." autoComplete="off" required /></div>

      <fieldset className="field-notes-destination">
        <legend>Which place is on your mind?</legend>
        <div className="field-notes-destination-options">
          {destinations.map((place) => (
            <label className="field-notes-destination-option" key={place}>
              <input type="radio" name="field-notes-destination" value={place} checked={destination === place} onChange={() => setDestination(place)} required />
              <span>{place}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field-notes-label" htmlFor="field-notes-message">Share a little moment</label>
      <textarea id="field-notes-message" value={note} onChange={(event) => setNote(event.target.value)} placeholder="What would you tell a friend about this place?" maxLength={280} rows={3} required />
      <span className="field-notes-counter">{note.length}/280</span>

      <label className="field-notes-consent">
        <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
        <span>When submissions are enabled, I’d like TripViews to try sending one personal Instagram message to say hello and ask about my experience. Delivery depends on Instagram’s messaging rules and settings.</span>
      </label>

      <p className="field-notes-privacy">Your username is only shown in your private preview. Instagram may require you to message the TripViews account first before it can reply.</p>
      <div className="field-notes-actions">
        <button className="field-notes-preview-button" type="button" onClick={previewSubmission}><span>Preview note</span><span aria-hidden="true">◉</span></button>
        <button className="field-notes-clear-button" type="button" onClick={clearForm}><span aria-hidden="true">↺</span><span>Clear</span></button>
        <button className="field-notes-submit" type="submit"><span>Submit my note</span><span aria-hidden="true">↗</span></button>
      </div>
      {statusTone === "warm" ? (
        <div className="field-note-celebration" role="status" aria-live="polite">
          <div className="field-note-confetti" aria-hidden="true">
            <span>🎉</span><span>✨</span><span>🎊</span><span>✦</span><span>🎉</span><span>✧</span><span>✦</span><span>✨</span>
          </div>
          <button className="field-note-celebration-close" type="button" aria-label="Dismiss thank-you message" onClick={() => { setStatus(""); setStatusTone(""); }}>×</button>
          <span className="field-note-celebration-icon" aria-hidden="true">🎉</span>
          <p className="field-note-celebration-kicker">A LITTLE NOTE FOR YOU</p>
          <p className="field-note-celebration-message">That’s a lovely note — thanks for sharing a little piece of your trip with us.</p>
          <p className="field-note-celebration-footnote">This is still a preview, so nothing has been saved or sent. 🌿</p>
        </div>
      ) : status ? (
        <p className={`field-notes-status ${statusTone ? `field-notes-status-${statusTone}` : ""}`} role="status" aria-live="polite">{status}</p>
      ) : null}
      {preview && (
        <section className="field-note-result" aria-label="Your field note preview">
          <div className="field-note-result-top"><span className="field-note-result-kicker">YOUR FIELD NOTE</span><span className="field-note-result-place">{preview.destination}</span></div>
          <p className="field-note-result-quote">“{preview.note}”</p>
          <div className="field-note-result-bottom"><span>@{preview.instagramHandle}</span><span>{consent ? "Personal hello requested" : "No message requested"}</span></div>
        </section>
      )}
    </form>
  );
}
