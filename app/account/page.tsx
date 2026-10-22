import Link from "next/link";
import AccountForm from "./account-form";

export default function AccountPage() {
  return (
    <main className="account-page section-wrap">
      <Link className="trip-create-back" href="/"> <span aria-hidden="true">←</span> Back to exploring</Link>
      <section className="account-layout" aria-labelledby="account-title">
        <div className="account-story">
          <p className="eyebrow">Your next view is closer</p>
          <h1 id="account-title">Keep the places<br />that <em>stay with you.</em></h1>
          <p>Sign in to collect places, shape your trips, and keep your mountain notes together.</p>
          <div className="account-story-note"><span aria-hidden="true">✦</span><span>One thoughtful trip at a time.</span></div>
        </div>
        <AccountForm />
      </section>
      <p className="account-prototype-note">UI preview only · Do not enter real credentials. Nothing is sent or saved.</p>
    </main>
  );
}
