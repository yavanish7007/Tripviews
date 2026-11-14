import Link from "next/link";
import AccountForm from "./account-form";
import AccountPlaceRails from "./place-rails";
import MotionHydrationSignal from "../motion-hydration-signal";

export default function AccountPage() {
  return (
    <main className="account-page section-wrap">
      <Link className="trip-create-back" href="/"> <span aria-hidden="true">←</span> Back to exploring</Link>
      <section className="account-layout" aria-label="TripViews account and destination preview">
        <div className="account-access-column">
          <div className="account-story">
            <p className="eyebrow">Your next view is closer</p>
            <h1 id="account-title">Keep the places<br />that <em>stay with you.</em></h1>
            <p>Sign in to collect places, shape your trips, and keep your mountain notes together.</p>
            <div className="account-story-note">
              <span className="account-story-mark" aria-hidden="true">
                <svg viewBox="0 0 36 36" fill="none">
                  <path d="M5 26.5 14.1 12l5.1 7.1 3.5-4.7L31 26.5H5Z" />
                  <path d="m11.1 26.5 6.6-10.1 6.9 10.1" />
                  <circle cx="26.8" cy="9.2" r="2.2" />
                </svg>
              </span>
              <span>One thoughtful trip at a time.</span>
            </div>
          </div>
          <AccountForm />
        </div>
        <AccountPlaceRails />
      </section>
      <p className="account-prototype-note">UI preview only · Do not enter real credentials. Nothing is sent or saved.</p>
      <MotionHydrationSignal />
    </main>
  );
}
