import Image from "next/image";
import Link from "next/link";
import { DESTINATIONS } from "../destinations/destination-data";
import { AdminUserDirectory } from "./admin-user-directory";

type IconName = "overview" | "places" | "reviews" | "people" | "settings" | "arrow" | "users" | "activity" | "pin" | "clock" | "spark" | "shield";

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    overview: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>,
    places: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></>,
    reviews: <><path d="M7 4.5h10a2 2 0 0 1 2 2v13H5v-13a2 2 0 0 1 2-2Z" /><path d="M9 4.5V3h6v1.5M8.5 11h7M8.5 15h5" /></>,
    people: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19c.5-3 2.3-4.5 5.5-4.5s5 1.5 5.5 4.5M16 5.5a3 3 0 0 1 0 5.8M17 14.5c2.1.6 3.2 2 3.5 4.5" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.2 1-1.5 2.6-1.5-.6a7.8 7.8 0 0 1-1.6.9l-.3 1.6h-3l-.3-1.6a7.8 7.8 0 0 1-1.6-.9l-1.5.6-1.5-2.6 1.2-1a7 7 0 0 1 0-1.9l-1.2-1 1.5-2.6 1.5.6a7.8 7.8 0 0 1 1.6-.9l.3-1.6h3l.3 1.6a7.8 7.8 0 0 1 1.6.9l1.5-.6 1.5 2.6-1.2 1a7 7 0 0 1-.1 1.9Z" transform="translate(-1 -1) scale(1.08)" /></>,
    arrow: <><path d="M7 17 17 7M8 7h9v9" /></>,
    users: <><path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20" /><circle cx="9.5" cy="7.5" r="3.5" /><path d="M17 11a3.5 3.5 0 1 0 0-7M17 14.5a4 4 0 0 1 4 4V20" /></>,
    activity: <><path d="M3 12h4l2.2-6 4.4 12 2.2-6H21" /></>,
    pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>,
    spark: <><path d="m12 3 1.7 6.3L20 11l-6.3 1.7L12 19l-1.7-6.3L4 11l6.3-1.7L12 3Z" /><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" /></>,
    shield: <><path d="M12 3 19 6v5c0 4.5-2.8 8-7 10-4.2-2-7-5.5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  };

  return <svg className="admin-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const metrics = [
  { label: "Registered accounts", value: "1,284", note: "Illustrative total", icon: "users" as const, trend: "+8.4%" },
  { label: "Active accounts", value: "386", note: "Sample · window TBD", icon: "activity" as const, trend: "sample" },
  { label: "Published places", value: "24", note: "Illustrative catalog", icon: "pin" as const, trend: "+3 this month" },
  { label: "Needs a review", value: "08", note: "Sample queue", icon: "reviews" as const, trend: "4 suggestions" },
];

const reviewItems = [
  { type: "Place suggestions", count: "04", detail: "Sample requests" },
  { type: "Creator contributions", count: "03", detail: "Sample submissions" },
  { type: "Information reports", count: "01", detail: "Sample report" },
];

const activityItems = [
  { title: "A guide draft was updated", note: "Sample activity · Kasar", time: "Today · 10:42" },
  { title: "A place suggestion arrived", note: "Sample activity · awaiting review", time: "Yesterday" },
  { title: "A local note was approved", note: "Sample activity · Jibhi", time: "Yesterday" },
];

function SampleTag() {
  return <span className="admin-sample-tag"><span /> Sample</span>;
}

export default function AdminDashboardPage() {
  return (
    <main className="admin-page" aria-labelledby="admin-title">
      <div className="admin-workspace" id="overview">
        <nav className="admin-primary-rail" aria-label="Admin sections">
          <a className="admin-rail-brand" href="#overview" aria-label="Admin overview"><Icon name="spark" /></a>
          <a className="admin-rail-link is-active" href="#overview" aria-current="location" aria-label="Overview"><Icon name="overview" /><span>Overview</span></a>
          <a className="admin-rail-link" href="#catalog" aria-label="Places and guides"><Icon name="places" /><span>Places</span></a>
          <a className="admin-rail-link" href="#review-queue" aria-label="Review queue"><Icon name="reviews" /><span>Reviews</span></a>
          <a className="admin-rail-link" href="#people" aria-label="Accounts"><Icon name="people" /><span>Accounts</span></a>
          <a className="admin-rail-link admin-rail-settings" href="#settings" aria-label="Workspace settings"><Icon name="settings" /><span>Settings</span></a>
        </nav>

        <div className="admin-main-column">
          <header className="admin-page-heading">
            <div>
              <p className="admin-eyebrow"><span /> TRIPVIEWS · OWNER WORKSPACE</p>
              <h1 id="admin-title">Good things are <em>taking shape.</em></h1>
              <p className="admin-heading-copy">A clear view of the places, people and contributions behind TripViews.</p>
            </div>
            <div className="admin-owner-chip" id="workspace-access">
              <span className="admin-owner-avatar"><Icon name="people" /></span>
              <span><small>WORKSPACE ACCESS</small><strong>Owner preview</strong><span className="admin-access-state"><Icon name="shield" /> Access controls not connected</span></span>
            </div>
          </header>

          <div className="admin-preview-note" role="note">
            <Icon name="spark" />
            <p><strong>Visual preview · sample figures only.</strong> Nothing here reads live accounts, saves changes or sends review actions.</p>
            <span>DEMO DATA</span>
          </div>

          <div className="admin-metric-grid" aria-label="Illustrative dashboard metrics">
            {metrics.map((metric) => (
              <article className="admin-metric-card" data-scroll-reveal="card" key={metric.label}>
                <div className="admin-metric-top"><span className="admin-metric-icon"><Icon name={metric.icon} /></span><SampleTag /></div>
                <p>{metric.label}</p>
                <div className="admin-metric-value-row"><strong>{metric.value}</strong><span>{metric.trend}</span></div>
                <small>{metric.note}</small>
              </article>
            ))}
          </div>

          <div className="admin-widget-grid">
            <AdminUserDirectory />

            <section className="admin-widget admin-growth-widget" id="growth" aria-labelledby="admin-growth-title" data-scroll-reveal="depth">
              <div className="admin-widget-heading">
                <div><p className="admin-eyebrow">A SAMPLE SNAPSHOT</p><h2 id="admin-growth-title">Community growth</h2><p>Illustrative account activity · last six months</p></div>
                <button className="admin-period-button" type="button" disabled aria-label="Sample period, not interactive">Last 6 months <span>⌄</span></button>
              </div>
              <div className="admin-chart-summary"><strong>1,284</strong><span>sample accounts</span><span className="admin-chart-change">+8.4% <small>illustrative</small></span></div>
              <div className="admin-chart-wrap">
                <svg viewBox="0 0 720 210" role="img" aria-labelledby="admin-chart-title admin-chart-description" preserveAspectRatio="none">
                  <title id="admin-chart-title">Illustrative account growth chart</title>
                  <desc id="admin-chart-description">A decorative six-month line that rises overall. It is sample data and is not connected to account records.</desc>
                  <path className="admin-chart-gridline" d="M44 25H704M44 70H704M44 115H704M44 160H704" />
                  <path className="admin-chart-line-muted" d="M44 139 C95 130 112 125 155 129 S220 146 264 118 S332 121 374 107 S445 120 486 91 S554 104 594 79 S660 90 704 53" />
                  <path className="admin-chart-line" d="M44 151 C88 141 108 108 154 118 S220 127 264 94 S329 109 374 81 S442 105 486 68 S550 82 594 56 S660 63 704 32" />
                  <circle className="admin-chart-point" cx="594" cy="56" r="5" />
                </svg>
                <div className="admin-chart-months" aria-hidden="true"><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span></div>
              </div>
              <div className="admin-chart-legend"><span><i /> Illustrative accounts</span><span><i /> Sample returning visitors</span></div>
            </section>

            <section className="admin-widget admin-review-widget" id="review-queue" aria-labelledby="admin-review-title" data-scroll-reveal="card">
              <div className="admin-widget-heading admin-compact-heading">
                <div><p className="admin-eyebrow">OWNER REVIEW</p><h2 id="admin-review-title">Needs a look</h2></div>
                <span className="admin-review-total">08</span>
              </div>
              <p className="admin-widget-description">Sample items awaiting attention. The review workflow is not connected yet.</p>
              <div className="admin-review-list">
                {reviewItems.map((item) => <div className="admin-review-row" key={item.type}><span className="admin-review-mark"><Icon name="clock" /></span><span><strong>{item.type}</strong><small>{item.detail}</small></span><b>{item.count}</b></div>)}
              </div>
              <p className="admin-planned-note">The private review screen is the next admin step.</p>
            </section>

            <section className="admin-widget admin-catalog-widget" id="catalog" aria-labelledby="admin-catalog-title" data-scroll-reveal="depth">
              <div className="admin-widget-heading">
                <div><p className="admin-eyebrow">DESTINATIONS &amp; PLACES</p><h2 id="admin-catalog-title">Your growing catalog</h2><p>Public guide previews from the current sample collection.</p></div>
                <button className="admin-outline-action" type="button" disabled title="The guide editor is not connected in this preview">Add a place <span aria-hidden="true">＋</span></button>
              </div>
              <div className="admin-place-list">
                {DESTINATIONS.map((destination) => (
                  <article className="admin-place-row" key={destination.slug}>
                    <span className={`admin-place-thumb ${destination.tone}`} aria-hidden="true"><Image src={destination.image} alt="" fill sizes="52px" quality={62} /></span>
                    <span className="admin-place-name"><strong>{destination.name}</strong><small>{destination.region}</small></span>
                    <span className="admin-published-state"><i /> Sample guide</span>
                    <Link href={`/destinations/${destination.slug}`} aria-label={`View the ${destination.name} public guide`}><Icon name="arrow" /></Link>
                  </article>
                ))}
              </div>
              <p className="admin-form-note"><Icon name="shield" /> Guide editing and publishing require approved server-side admin access.</p>
            </section>

            <section className="admin-widget admin-activity-widget" id="activity" aria-labelledby="admin-activity-title" data-scroll-reveal="card">
              <div className="admin-widget-heading admin-compact-heading"><div><p className="admin-eyebrow">RECENT ACTIVITY</p><h2 id="admin-activity-title">Around TripViews</h2></div><span className="admin-live-indicator"><i /> SAMPLE</span></div>
              <div className="admin-activity-list">
                {activityItems.map((item, index) => <article className="admin-activity-row" key={item.title}><span className={`admin-activity-node${index === 0 ? " is-current" : ""}`}><Icon name={index === 0 ? "places" : index === 1 ? "reviews" : "spark"} /></span><span><strong>{item.title}</strong><small>{item.note}</small></span><time>{item.time}</time></article>)}
              </div>
              <a className="admin-widget-link" href="#review-queue">View the sample queue <span aria-hidden="true">↗</span></a>
            </section>

            <section className="admin-widget admin-controls-widget" id="settings" aria-labelledby="admin-controls-title" data-scroll-reveal="card">
              <div className="admin-widget-heading admin-compact-heading"><div><p className="admin-eyebrow">WORKSPACE</p><h2 id="admin-controls-title">A note on access</h2></div><span className="admin-settings-icon"><Icon name="shield" /></span></div>
              <p>Admin sections and layout preferences will be connected after sign-in roles and access rules are approved.</p>
              <a className="admin-widget-link" href="#people">Account setup comes later <span aria-hidden="true">↗</span></a>
            </section>
          </div>

          <footer className="admin-page-footer"><span>TRIPVIEWS · OWNER WORKSPACE PREVIEW</span><span>Sample content · nothing is saved or shared</span></footer>
        </div>

        <nav className="admin-quick-dock" aria-label="Quick navigation">
          <a href="#catalog" aria-label="Add or manage a place" data-label="Add / manage places"><Icon name="places" /><span>Add place</span><i>Add / manage places</i></a>
          <a href="#review-queue" aria-label="Review queue" data-label="Review queue"><Icon name="reviews" /><span>Review</span><i>Review queue</i></a>
          <a href="#people" aria-label="Account access preview" data-label="Account access"><Icon name="people" /><span>Accounts</span><i>Account access</i></a>
          <a href="#settings" aria-label="Workspace settings" data-label="Workspace settings"><Icon name="settings" /><span>Settings</span><i>Workspace settings</i></a>
        </nav>
      </div>
    </main>
  );
}
