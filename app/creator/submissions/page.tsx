import type { Metadata } from "next";
import Link from "next/link";
import SubmissionsView from "./submissions-view";
import styles from "./submissions.module.css";

export const metadata: Metadata = {
  title: "My contributions | TripViews",
  description: "Preview contribution statuses and reviewer notes on TripViews.",
};

export default function CreatorSubmissionsPage() {
  return (
    <main className={`section-wrap ${styles.page}`}>
      <Link className="trip-create-back" href="/contribute">
        <span aria-hidden="true">←</span> Back to contributing
      </Link>

      <header className={styles.heading}>
        <div>
          <p className="eyebrow">Your field notes</p>
          <h1>Good places, <em>shared forward.</em></h1>
        </div>
        <p className={styles.lede}>A quiet place to follow the notes you send in and see what happens next.</p>
      </header>

      <div className={styles.previewNotice} role="note">
        <span className={styles.noticeMark} aria-hidden="true">i</span>
        <p><strong>Visual preview.</strong> These are example submissions, not items from an account. Real submissions will require sign-in. Nothing here is saved or connected to a reviewer.</p>
        <span className={styles.sampleTag}>SAMPLE DATA</span>
      </div>

      <SubmissionsView />

      <section className={styles.nextStep}>
        <div>
          <p className={styles.kicker}>Have another detail to share?</p>
          <h2>Leave a note for the next traveler.</h2>
        </div>
        <Link href="/contribute" className={styles.newContribution}>Share a contribution <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
