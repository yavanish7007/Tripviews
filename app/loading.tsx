export default function Loading() {
  return (
    <main className="route-loading" role="status" aria-live="polite" aria-label="Loading the next TripViews page">
      <div className="route-loading-card">
        <span className="route-loading-orbit" aria-hidden="true"><span /></span>
        <span className="route-loading-copy"><span className="route-loading-kicker">TRIPVIEWS</span><span>Finding your next view…</span></span>
      </div>
    </main>
  );
}
