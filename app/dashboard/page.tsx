"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const avatarOptions = Array.from({ length: 13 }, (_, index) => ({
  id: index + 1,
  thumbnail: `/Avatars/thumbs/avatar-${index + 1}.webp`,
  image: `/Avatars/display/avatar-${index + 1}.webp`,
  label: `Avatar ${index + 1}`,
}));

const recentPlaces = [
  { name: "Kasar", region: "Uttarakhand", note: "Quiet ridgelines & orchard air", image: "/images/kasar.jpg", href: "/destinations/kasar" },
  { name: "Jibhi", region: "Himachal Pradesh", note: "Riverside trails & cedar woods", image: "/images/jibhi.jpg", href: "/destinations/jibhi" },
  { name: "Munsyari", region: "Uttarakhand", note: "Big mountain views, slow mornings", image: "/images/munsyari.jpg", href: "/destinations/munsyari" },
];

const suggestionStages = ["Sent", "In review", "Accepted", "Available on site"];
type EditableProfileField = "name" | "email" | "instagram";

function PencilIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m12.9 3.4 3.7 3.7M4 16l3.7-.8L16 6.9a1.9 1.9 0 0 0-2.7-2.7L5 12.4 4 16Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function UserDashboardPage() {
  const [selectedAvatar, setSelectedAvatar] = useState(1);
  const [profile, setProfile] = useState({ name: "Mira Rawat", email: "mira@example.com", instagram: "" });
  const [editingField, setEditingField] = useState<EditableProfileField | null>(null);
  const [draft, setDraft] = useState("");
  const [editError, setEditError] = useState("");
  const [suggestionPreview, setSuggestionPreview] = useState(false);
  const [suggestion, setSuggestion] = useState({ place: "", region: "", itinerary: "" });
  const [suggestionError, setSuggestionError] = useState("");
  const [recentPaused, setRecentPaused] = useState(false);
  const avatar = avatarOptions[selectedAvatar - 1];

  const beginEdit = (field: EditableProfileField) => {
    setDraft(profile[field]);
    setEditError("");
    setEditingField(field);
  };

  const saveEdit = (event: React.FormEvent<HTMLFormElement>, field: EditableProfileField) => {
    event.preventDefault();
    const value = draft.trim();
    if (field === "name" && (!value || value.length > 48)) {
      setEditError("Use a name between 1 and 48 characters.");
      return;
    }
    if (field === "email" && (value.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
      setEditError("Enter a valid email for this preview.");
      return;
    }
    if (field === "instagram" && value.length > 31) {
      setEditError("Instagram usernames can be up to 30 characters.");
      return;
    }
    if (field === "instagram" && value && !/^@?[A-Za-z0-9._]{1,30}$/.test(value)) {
      setEditError("Use letters, numbers, periods or underscores.");
      return;
    }
    setProfile((current) => ({ ...current, [field]: value }));
    setEditingField(null);
    setEditError("");
  };

  const cancelEdit = () => {
    setEditingField(null);
    setEditError("");
  };

  const submitSuggestionPreview = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!suggestion.place.trim() || !suggestion.region.trim() || !suggestion.itinerary.trim()) {
      setSuggestionError("Add a place, region and a few itinerary notes to prepare the preview.");
      return;
    }
    setSuggestionError("");
    setSuggestionPreview(true);
  };

  useEffect(() => {
    const hydratedPath = window.location.pathname;
    document.documentElement.dataset.motionHydratedPath = hydratedPath;
    document.dispatchEvent(new CustomEvent("tripviews:page-hydrated", { detail: { pathname: hydratedPath } }));
    return () => {
      if (document.documentElement.dataset.motionHydratedPath === window.location.pathname) {
        delete document.documentElement.dataset.motionHydratedPath;
      }
    };
  }, []);

  return (
    <main className="dashboard-page section-wrap">
      <header className="dashboard-heading">
        <div>
          <p className="eyebrow">YOUR TRIPVIEWS SPACE</p>
          <h1>Your next view,<br /><em>taking shape.</em></h1>
          <p className="dashboard-heading-copy">A quiet place for the trips and places you want to keep close.</p>
        </div>
        <div className="dashboard-profile-actions">
          <Link href="/account" className="dashboard-profile-card" aria-label="Open account and sign-in preview" data-scroll-reveal="card">
            <span className="dashboard-avatar" aria-hidden="true">
              <Image src={avatar.thumbnail} alt="" width={46} height={46} sizes="46px" />
            </span>
            <span className="dashboard-profile-copy"><small>SAMPLE PROFILE</small><strong>{profile.name}</strong><span>Account access preview <b aria-hidden="true">↗</b></span></span>
          </Link>
        </div>
      </header>

      <section className="dashboard-overview" aria-label="Trip and account overview">
        <article className="dashboard-profile-hero" aria-label="Sample traveler profile" data-scroll-reveal="depth">
          <div className="dashboard-profile-information">
            <div className="dashboard-profile-kicker"><span>TRAVELER PROFILE</span><span>SAMPLE · NOT SAVED</span></div>
            <h2>{profile.name.split(" ")[0]}’s space,<br /><em>your pace.</em></h2>
            <p className="dashboard-profile-intro">A little home for the places you love and the trips you’re dreaming up.</p>
            <dl className="dashboard-profile-fields">
              {(["name", "email"] as const).map((field) => (
                <div key={field}>
                  <dt>{field === "name" ? "Name" : "Email"}</dt>
                  {editingField === field ? (
                    <dd className="dashboard-profile-edit-value">
                      <form className="dashboard-inline-edit" onSubmit={(event) => saveEdit(event, field)}>
                        <input aria-label={`Edit ${field}`} autoFocus maxLength={field === "name" ? 48 : 254} type={field === "email" ? "email" : "text"} value={draft} onChange={(event) => setDraft(event.target.value)} />
                        <button type="submit" className="dashboard-edit-save">Save</button>
                        <button type="button" className="dashboard-edit-cancel" onClick={cancelEdit}>Cancel</button>
                      </form>
                      {editError && <p className="dashboard-edit-error" role="alert">{editError}</p>}
                    </dd>
                  ) : (
                    <dd className="dashboard-profile-value">
                      <span>{profile[field]}</span>
                      <button type="button" className="dashboard-edit-trigger" aria-label={`Edit ${field}`} onClick={() => beginEdit(field)}><PencilIcon /></button>
                    </dd>
                  )}
                </div>
              ))}
            </dl>
            <div className="dashboard-profile-links">
              <Link href="/account" className="dashboard-primary-link">Account access preview <span aria-hidden="true">↗</span></Link>
              <span>Example details only</span>
            </div>
          </div>
          <div className="dashboard-profile-visual" aria-hidden="true">
            <span className="dashboard-avatar-orbit dashboard-avatar-orbit-one" />
            <span className="dashboard-avatar-orbit dashboard-avatar-orbit-two" />
            <span className="dashboard-avatar-bleed" style={{ backgroundImage: `url("${avatar.image}")` }} />
            <div className="dashboard-avatar-art" data-scroll-parallax="deep">
              <Image src={avatar.image} alt="" fill sizes="(max-width: 680px) 52vw, (max-width: 1000px) 38vw, 34vw" />
            </div>
            <span className="dashboard-avatar-caption">{profile.name} · TripViews traveler</span>
          </div>
          <details className="dashboard-avatar-menu">
            <summary aria-label="Change dashboard avatar">Change avatar</summary>
            <div className="dashboard-avatar-menu-panel">
              <p className="eyebrow">CHOOSE YOUR PROFILE AVATAR</p>
              <div className="dashboard-avatar-options" role="group" aria-label="Available profile avatars">
                {avatarOptions.map((option) => (
                  <button key={option.id} type="button" aria-label={`Choose ${option.label}`} aria-pressed={selectedAvatar === option.id} onClick={() => setSelectedAvatar(option.id)}>
                    <Image src={option.thumbnail} alt="" width={38} height={38} sizes="38px" />
                  </button>
                ))}
              </div>
              <p className="dashboard-avatar-menu-note">Preview only. This choice isn’t saved to an account.</p>
            </div>
          </details>
        </article>

        <div className="dashboard-side-stack">
          <section className="dashboard-contribution-card" aria-labelledby="dashboard-contribution-title" data-scroll-reveal="card">
            <div className="dashboard-card-kicker"><span aria-hidden="true">✳</span><p className="eyebrow">A NOTE FROM THE ROAD</p></div>
            <h2 id="dashboard-contribution-title">Local knowledge grows here.</h2>
            <p className="dashboard-contribution-example">“The riverside path is loveliest before the afternoon crowds.”</p>
            <div className="dashboard-status-row"><span>Example contribution</span><strong><i /> Pending review</strong></div>
            <p className="dashboard-status-footnote">Fictional status only. Real submissions will appear in your account.</p>
            <Link href="/contribute" className="dashboard-text-link">Share a local tip <span aria-hidden="true">↗</span></Link>
          </section>
          <section className="dashboard-next-card" aria-label="Planning shortcut" data-scroll-reveal="card">
            <div><p className="eyebrow">READY FOR ANOTHER IDEA?</p><h2>Start with a place.</h2><span>Browse the first collection</span></div>
            <Link href="/destinations" aria-label="Browse destinations">↗</Link>
          </section>
        </div>
        <section className="dashboard-instagram-strip" aria-label="Instagram profile detail">
          <div className="dashboard-instagram-copy">
            <span className="eyebrow">INSTAGRAM · OPTIONAL</span>
            {editingField === "instagram" ? (
              <form className="dashboard-inline-edit dashboard-instagram-edit" onSubmit={(event) => saveEdit(event, "instagram")}>
                <span aria-hidden="true">@</span>
                <input aria-label="Edit Instagram username" autoFocus maxLength={31} type="text" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="yourhandle" />
                <button type="submit" className="dashboard-edit-save">Save</button>
                <button type="button" className="dashboard-edit-cancel" onClick={cancelEdit}>Cancel</button>
              </form>
            ) : (
              <strong>{profile.instagram ? `@${profile.instagram.replace(/^@/, "")}` : "Add your username"}</strong>
            )}
            {editingField === "instagram" && editError && <p className="dashboard-edit-error" role="alert">{editError}</p>}
            <span className="dashboard-instagram-note">Preview only · nothing is saved or shared</span>
            <span className="dashboard-instagram-privacy">Optional profile info · public visibility is undecided</span>
          </div>
          {editingField !== "instagram" && <button type="button" className="dashboard-edit-trigger" aria-label="Edit Instagram username" onClick={() => beginEdit("instagram")}><PencilIcon /></button>}
        </section>
      </section>

      <section className="dashboard-activity" aria-label="Travel activity overview">
        <div className="dashboard-section-heading">
          <div><p className="eyebrow">A LITTLE MOMENTUM</p><h2>Your travel shelf, at a glance.</h2></div>
          <span className="dashboard-demo-label">SAMPLE NUMBERS</span>
        </div>
        <div className="dashboard-metric-grid">
          <article className="dashboard-metric-widget" data-scroll-reveal="card">
            <span className="dashboard-metric-icon" aria-hidden="true">⌖</span><p>Places saved</p><strong>03</strong><span className="dashboard-metric-caption">in your sample shelf</span>
            <div className="dashboard-sparkline" aria-hidden="true"><i style={{ height: "30%" }} /><i style={{ height: "46%" }} /><i style={{ height: "39%" }} /><i style={{ height: "64%" }} /><i style={{ height: "51%" }} /><i style={{ height: "82%" }} /></div>
          </article>
          <article className="dashboard-metric-widget" data-scroll-reveal="card">
            <span className="dashboard-metric-icon" aria-hidden="true">↗</span><p>Trip ideas</p><strong>01</strong><span className="dashboard-metric-caption">a sample plan in progress</span>
            <div className="dashboard-metric-track" aria-hidden="true"><i style={{ width: "42%" }} /></div>
          </article>
          <article className="dashboard-metric-widget dashboard-metric-status" data-scroll-reveal="card">
            <span className="dashboard-metric-icon" aria-hidden="true">✳</span><p>Place suggestion</p><strong>In review</strong><span className="dashboard-metric-caption">example status · admin managed</span>
            <div className="dashboard-status-dots" aria-hidden="true"><i className="is-current" /><i className="is-current" /><i /><i /></div>
          </article>
        </div>
      </section>

      <section className="dashboard-grow-section" aria-labelledby="dashboard-grow-title">
        <div className="dashboard-section-heading">
          <div><p className="eyebrow">NOTES FROM YOUR ROUTE</p><h2 id="dashboard-grow-title">Help the next traveler find their way.</h2></div>
          <span className="dashboard-demo-label">PREVIEW ONLY</span>
        </div>
        <div className="dashboard-grow-grid">
          <article className="dashboard-grow-widget dashboard-suggestion-widget" data-scroll-reveal="card">
            <div className="dashboard-widget-heading"><span className="dashboard-widget-symbol" aria-hidden="true">＋</span><div><p className="eyebrow">SUGGEST A PLACE</p><h3>Know a spot we should cover?</h3></div></div>
            <p className="dashboard-widget-copy">Share the place and a simple day-wise route. Suggestions stay private while TripViews reviews them.</p>
            <form className="dashboard-suggestion-form" onSubmit={submitSuggestionPreview}>
              <label>Place or nearby spot<input maxLength={80} value={suggestion.place} onChange={(event) => setSuggestion((current) => ({ ...current, place: event.target.value }))} placeholder="e.g. a waterfall near Kasar" /></label>
              <label>Region or nearest town<input maxLength={80} value={suggestion.region} onChange={(event) => setSuggestion((current) => ({ ...current, region: event.target.value }))} placeholder="e.g. Almora, Uttarakhand" /></label>
              <label className="dashboard-itinerary-label">Your rough itinerary<textarea maxLength={1200} rows={3} value={suggestion.itinerary} onChange={(event) => setSuggestion((current) => ({ ...current, itinerary: event.target.value }))} placeholder="Add route stops, viewpoints, cafés, temples or useful timing notes…" /></label>
              <div className="dashboard-upload-block dashboard-upload-locked" aria-label="Itinerary file upload coming soon">
                <span className="dashboard-lock-emblem" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><rect x="5" y="10" width="14" height="11" rx="3" stroke="currentColor" strokeWidth="1.6"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg></span>
                <span className="dashboard-lock-copy"><strong>Itinerary attachments</strong><small>Screenshots, PDF and Word files can be added here later.</small></span>
                <span className="dashboard-coming-soon">Coming soon</span>
                <span className="dashboard-lock-footnote">Your place name, region and itinerary notes are the details planned for private super-admin review. File uploads are not available yet.</span>
              </div>
              {suggestionError && <p className="dashboard-form-message" role="alert">{suggestionError}</p>}
              <div className="dashboard-suggestion-actions"><button type="submit" className="dashboard-primary-link">Prepare suggestion <span aria-hidden="true">↗</span></button><span>Nothing is sent or saved yet.</span></div>
              {suggestionPreview && <p className="dashboard-suggestion-confirmation" role="status">Preview ready for “{suggestion.place.trim()}”. Nothing has been sent or saved. When submissions are connected, these details will go privately to the super-admin review queue.</p>}
            </form>
          </article>
          <aside className="dashboard-grow-aside">
            <article className="dashboard-grow-widget dashboard-status-widget" data-scroll-reveal="card">
              <div className="dashboard-widget-heading"><span className="dashboard-widget-symbol" aria-hidden="true">◷</span><div><p className="eyebrow">SUGGESTION JOURNEY</p><h3>Know where it stands.</h3></div></div>
              <p className="dashboard-widget-copy">A sample request moves through these steps. In the real dashboard, only the super-admin can update its status.</p>
              <div className="dashboard-suggestion-sample"><div><span>EXAMPLE PLACE</span><strong>Forest viewpoint near Kasar</strong></div><span className="dashboard-current-status">In review</span></div>
              <ol className="dashboard-status-timeline">{suggestionStages.map((stage, index) => <li className={index < 2 ? "is-complete" : ""} key={stage}><span>{index + 1}</span><div><strong>{stage}</strong><small>{index === 0 ? "Suggestion received" : index === 1 ? "Being checked by TripViews" : index === 2 ? "Approved for the guide" : "Published for travelers"}</small></div></li>)}</ol>
              <p className="dashboard-status-disclaimer">Illustrative status only · not a live submission</p>
            </article>
            <article className="dashboard-grow-widget dashboard-upload-note" data-scroll-reveal="card">
              <span className="eyebrow">YOUR FILES, YOURS</span><h3>Private until reviewed.</h3><p>Screenshots and documents will only be visible to you and authorized TripViews reviewers after secure uploads are connected.</p>
            </article>
          </aside>
        </div>
      </section>

      <section className="dashboard-saved-section" aria-labelledby="dashboard-saved-title" data-scroll-reveal="row">
        <div className="dashboard-section-heading">
          <div><p className="eyebrow">RECENTLY VISITED · SAMPLE</p><h2 id="dashboard-saved-title">Places you’ve been exploring.</h2></div>
          <div className="dashboard-recent-controls"><span className="dashboard-demo-label">EXAMPLE VIEWS</span><button type="button" aria-label={recentPaused ? "Play recently visited places" : "Pause recently visited places"} aria-pressed={recentPaused} onClick={() => setRecentPaused((paused) => !paused)}>{recentPaused ? "Play" : "Pause"}</button><Link href="/destinations" className="dashboard-text-link">Explore all places <span aria-hidden="true">↗</span></Link></div>
        </div>
        <div className={`dashboard-recent-window${recentPaused ? " is-paused" : ""}`}>
          <div className="dashboard-recent-track">
            {[...recentPlaces, ...recentPlaces].map((place, index) => (
              <Link href={place.href} className="dashboard-recent-card" key={`${place.name}-${index}`} aria-hidden={index >= recentPlaces.length} tabIndex={index >= recentPlaces.length ? -1 : undefined} data-scroll-reveal="card">
                <span className="dashboard-recent-image"><Image src={place.image} alt="" fill sizes="(max-width: 680px) 76vw, (max-width: 1000px) 38vw, 28vw" /><span>{String((index % recentPlaces.length) + 1).padStart(2, "0")}</span><i aria-hidden="true">↗</i></span>
                <span className="dashboard-recent-copy"><small>{place.region}</small><strong>{place.name}</strong><span>{place.note}</span></span>
              </Link>
            ))}
          </div>
        </div>
        <p className="dashboard-recent-disclaimer">Example recent views for the preview · real visit history is not tracked.</p>
      </section>

      <footer className="dashboard-bottom-note">
        <span aria-hidden="true">◇</span>
        <p><strong>Your real trips stay yours.</strong> When accounts are connected, this page will only show records that belong to the signed-in owner.</p>
      </footer>
    </main>
  );
}
