import type { Metadata } from "next";
import Link from "next/link";
import ContributionForm from "./contribution-form";
import styles from "./contribute.module.css";

export const metadata: Metadata = {
  title: "Share a local tip | TripViews",
  description: "Share a thoughtful place recommendation or practical travel tip with TripViews.",
};

export default function ContributePage() {
  return (
    <main className={`section-wrap ${styles.page}`}>
      <Link className="trip-create-back" href="/">
        <span aria-hidden="true">←</span> Back to exploring
      </Link>

      <header className={styles.heading}>
        <div>
          <p className="eyebrow">A little local knowledge</p>
          <h1>Leave a note for <em>the next traveler.</em></h1>
        </div>
        <p className={styles.lede}>
          A quiet viewpoint, a useful detail, a place worth the detour. The best guides grow one thoughtful tip at a time.
        </p>
      </header>

      <div className={styles.layout}>
        <ContributionForm />

        <aside className={styles.aside} aria-label="Contribution guidance">
          <section className={styles.noteCard}>
            <span className={styles.mark} aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path d="m4 24 8-13 4 6 3-4 9 11H4Z" />
                <path d="m9 24 7-10 7 10" />
                <circle cx="24" cy="8" r="2" />
              </svg>
            </span>
            <p className={styles.kicker}>A good note travels</p>
            <h2>Small details make a place feel closer.</h2>
            <p className={styles.asideCopy}>
              Share what you noticed: when to go, what to bring, or the little turn that is easy to miss.
            </p>
            <ul className={styles.promptList}>
              <li><span aria-hidden="true">01</span> Keep it kind and useful</li>
              <li><span aria-hidden="true">02</span> Share only what you know</li>
              <li><span aria-hidden="true">03</span> Leave private details out</li>
            </ul>
          </section>

          <section className={styles.privacyCard}>
            <p className={styles.kicker}>Before a real submission</p>
            <h3>Your note stays yours until reviewed.</h3>
            <p>Live submissions will require sign-in. This page is a local preview; nothing is sent, saved, or published.</p>
            <Link href="/account" className={styles.accountLink}>Visit the account preview <span aria-hidden="true">↗</span></Link>
          </section>
        </aside>
      </div>
    </main>
  );
}
