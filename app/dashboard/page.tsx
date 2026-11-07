import Image from "next/image";
import Link from "next/link";

const savedPlaces = [
  { name: "Kasar", region: "Uttarakhand", note: "Quiet ridgelines & orchard air", image: "/images/kasar.jpg", href: "/destinations/kasar" },
  { name: "Jibhi", region: "Himachal Pradesh", note: "Riverside trails & cedar woods", image: "/images/jibhi.jpg", href: "/destinations/jibhi" },
  { name: "Munsyari", region: "Uttarakhand", note: "Big mountain views, slow mornings", image: "/images/munsyari.jpg", href: "/destinations/munsyari" },
];

export default function UserDashboardPage() {
  return (
    <main className="dashboard-page section-wrap">
      <header className="dashboard-heading">
        <div>
          <p className="eyebrow">YOUR TRIPVIEWS SPACE</p>
          <h1>Your next view,<br /><em>taking shape.</em></h1>
          <p className="dashboard-heading-copy">A quiet place for the trips and places you want to keep close.</p>
        </div>
        <Link href="/account" className="dashboard-profile-card" aria-label="Open account and sign-in preview" data-scroll-reveal="card">
          <span className="dashboard-avatar" aria-hidden="true">
            <svg viewBox="0 0 80 80" fill="none">
              <defs>
                <linearGradient id="avatar-bg" x1="10" y1="6" x2="70" y2="76" gradientUnits="userSpaceOnUse"><stop stopColor="#E2C38D"/><stop offset="1" stopColor="#718D81"/></linearGradient>
                <linearGradient id="avatar-coat" x1="24" y1="43" x2="58" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#344E45"/><stop offset="1" stopColor="#172822"/></linearGradient>
              </defs>
              <circle cx="40" cy="40" r="40" fill="url(#avatar-bg)"/>
              <path d="M16 80c2-14 10-23 24-23s22 9 24 23H16Z" fill="url(#avatar-coat)"/>
              <path d="M29 34c0-12 5-20 13-20 9 0 14 8 14 20 0 10-6 17-14 17S29 44 29 34Z" fill="#D99D73"/>
              <path d="M27 34c-1-15 5-25 16-25 11 0 18 8 16 25-4-2-7-6-9-11-5 6-13 10-23 11Z" fill="#272522"/>
              <path d="M33 58c2 5 5 8 9 8s7-3 9-8l-4-5h-9l-5 5Z" fill="#E2AA80"/>
              <path d="M28 80c2-11 6-17 12-20l4 7 4-7c6 3 10 9 12 20H28Z" fill="url(#avatar-coat)"/>
              <path d="m38 63 4 5 4-5" stroke="#D6B577" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </span>
          <span className="dashboard-profile-copy"><small>TRAVELER PROFILE</small><strong>Made for your own pace.</strong><span>Account preview <b aria-hidden="true">↗</b></span></span>
        </Link>
      </header>

      <aside className="dashboard-preview-notice" role="note" data-scroll-reveal="row">
        <span className="dashboard-notice-mark" aria-hidden="true">i</span>
        <p><strong>Visual preview.</strong> Trips, places and contribution status below are examples. Nothing here is saved to an account.</p>
        <span className="dashboard-preview-tag">SAMPLE CONTENT</span>
      </aside>

      <section className="dashboard-overview" aria-label="Trip and account overview">
        <article className="dashboard-feature-trip" data-scroll-reveal="depth">
          <div className="dashboard-feature-image">
            <Image src="/images/kasar.jpg" alt="Mountain ridges near Kasar" fill priority sizes="(max-width: 760px) 100vw, 62vw" />
            <span className="dashboard-image-shade" aria-hidden="true" />
            <span className="dashboard-image-label">A SAMPLE ITINERARY</span>
            <div className="dashboard-feature-copy">
              <div className="dashboard-trip-meta"><span>UTTARAKHAND</span><span>3 DAYS · EXAMPLE</span></div>
              <h2>A few slow days<br />in Kasar</h2>
              <p>Village paths, a quiet view, and a little room for the day to wander.</p>
              <Link href="/trips/example-kasar" className="dashboard-primary-link">Open the sample plan <span aria-hidden="true">↗</span></Link>
              <div className="dashboard-trip-progress" aria-label="Example plan has two of three days outlined"><span /><span /><span className="is-next" /></div>
            </div>
            <span className="dashboard-image-footnote">Example plan · not saved</span>
          </div>
          <div className="dashboard-avatar-stage" aria-hidden="true">
            <span className="dashboard-avatar-orbit dashboard-avatar-orbit-one" />
            <span className="dashboard-avatar-orbit dashboard-avatar-orbit-two" />
            <Image src="/Avatars/Avatar-1.png" alt="" fill data-scroll-parallax="deep" sizes="(max-width: 680px) 52vw, (max-width: 1000px) 38vw, 34vw" />
            <span className="dashboard-avatar-caption">A traveler’s own pace</span>
          </div>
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
      </section>

      <section className="dashboard-saved-section" aria-labelledby="dashboard-saved-title" data-scroll-reveal="row">
        <div className="dashboard-section-heading">
          <div><p className="eyebrow">YOUR TRAVEL SHELF</p><h2 id="dashboard-saved-title">Places to keep close.</h2></div>
          <Link href="/destinations" className="dashboard-text-link">Explore all places <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="dashboard-saved-list">
          {savedPlaces.map((place, index) => (
            <Link href={place.href} className="dashboard-saved-card" key={place.name} data-scroll-reveal="card">
              <span className="dashboard-saved-image">
                <Image src={place.image} alt="" fill sizes="96px" />
                <span aria-hidden="true">0{index + 1}</span>
              </span>
              <span className="dashboard-saved-copy"><small>{place.region}</small><strong>{place.name}</strong><span>{place.note}</span></span>
              <span className="dashboard-saved-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <footer className="dashboard-bottom-note">
        <span aria-hidden="true">◇</span>
        <p><strong>Your real trips stay yours.</strong> When accounts are connected, this page will only show records that belong to the signed-in owner.</p>
      </footer>
    </main>
  );
}
