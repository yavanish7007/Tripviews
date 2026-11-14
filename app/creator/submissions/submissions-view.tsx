"use client";

import { useMemo, useState } from "react";
import styles from "./submissions.module.css";

type Status = "in_review" | "approved" | "changes_needed";
type Filter = "all" | Status;

type SampleSubmission = {
  id: string;
  place: string;
  region: string;
  kind: string;
  title: string;
  excerpt: string;
  submitted: string;
  dateLabel: string;
  status: Status;
  feedback?: string;
};

const examples: SampleSubmission[] = [
  {
    id: "sample-1",
    place: "Kasar",
    region: "Uttarakhand",
    kind: "PLACE NOTE",
    title: "A quieter path above the orchard",
    excerpt: "The ridge feels calmest before the village wakes. Keep a little time for the last turn above the trees.",
    submitted: "2026-11-03",
    dateLabel: "03 Nov 2026",
    status: "in_review",
  },
  {
    id: "sample-2",
    place: "Jibhi",
    region: "Himachal Pradesh",
    kind: "PRACTICAL TIP",
    title: "A light layer helps by the river",
    excerpt: "Even on a bright afternoon, the riverside air can feel cool once the sun moves behind the pines.",
    submitted: "2026-10-19",
    dateLabel: "19 Oct 2026",
    status: "approved",
  },
  {
    id: "sample-3",
    place: "Sojha",
    region: "Himachal Pradesh",
    kind: "PLACE NOTE",
    title: "A sunrise point beyond the bend",
    excerpt: "There is a small open view just past the cedar turn, a short walk from the road.",
    submitted: "2026-10-11",
    dateLabel: "11 Oct 2026",
    status: "changes_needed",
    feedback: "Could you add one nearby landmark or a clearer direction so travelers can identify the turn?",
  },
];

const filterOptions: { id: Filter; label: string }[] = [
  { id: "all", label: "All notes" },
  { id: "in_review", label: "In review" },
  { id: "approved", label: "Approved" },
  { id: "changes_needed", label: "Needs changes" },
];

const statusLabel: Record<Status, string> = {
  in_review: "In review",
  approved: "Approved",
  changes_needed: "Needs changes",
};

function StatusGlyph({ status }: { status: Status }) {
  return <span className={`${styles.statusGlyph} ${styles[`status_${status}`]}`} aria-hidden="true" />;
}

function formatCount(value: number) {
  return value.toString().padStart(2, "0");
}

export default function SubmissionsView() {
  const [filter, setFilter] = useState<Filter>("all");
  const [expandedFeedback, setExpandedFeedback] = useState<string | null>(null);

  const visibleItems = useMemo(
    () => examples.filter((item) => filter === "all" || item.status === filter),
    [filter],
  );
  const underReview = examples.filter((item) => item.status === "in_review").length;
  const decisions = examples.filter((item) => item.status !== "in_review").length;

  return (
    <div className={styles.content}>
      <section className={styles.stats} aria-label="Sample submission summary">
        <article className={styles.statCard}><span className={styles.statLabel}>TOTAL NOTES <i>EXAMPLE</i></span><strong>{formatCount(examples.length)}</strong><span className={styles.statCaption}>Illustrative submissions</span></article>
        <article className={styles.statCard}><span className={styles.statLabel}>IN REVIEW <i>EXAMPLE</i></span><strong>{formatCount(underReview)}</strong><span className={styles.statCaption}>Waiting for a response</span></article>
        <article className={styles.statCard}><span className={styles.statLabel}>DECISIONS <i>EXAMPLE</i></span><strong>{formatCount(decisions)}</strong><span className={styles.statCaption}>Feedback in this sample</span></article>
      </section>

      <section className={styles.listSection} aria-labelledby="submission-list-title">
        <div className={styles.listHeading}>
          <div>
            <p className={styles.kicker}>The journey of a note</p>
            <h2 id="submission-list-title">Your contributions</h2>
          </div>
          <span className={styles.resultCount}>{visibleItems.length} examples</span>
        </div>

        <div className={styles.filterBar} role="group" aria-label="Filter example contributions">
          {filterOptions.map((option) => (
            <button key={option.id} type="button" className={`${styles.filterOption} ${filter === option.id ? styles.filterSelected : ""}`} aria-pressed={filter === option.id} onClick={() => { setFilter(option.id); setExpandedFeedback(null); }}>
              {option.label}
              {option.id !== "all" && <span>{formatCount(examples.filter((item) => item.status === option.id).length)}</span>}
            </button>
          ))}
        </div>

        <div className={styles.cards}>
          {visibleItems.map((item, index) => (
            <article className={styles.submissionCard} key={item.id}>
              <div className={styles.cardTop}>
                <span className={styles.index}>0{index + 1}</span>
                <span className={`${styles.statusPill} ${styles[`pill_${item.status}`]}`}><StatusGlyph status={item.status} />{statusLabel[item.status]}</span>
              </div>
              <p className={styles.meta}>{item.kind} <span>·</span> {item.place} <span>·</span> {item.region}</p>
              <h3>{item.title}</h3>
              <p className={styles.excerpt}>{item.excerpt}</p>

              {item.feedback && (
                <div className={styles.feedbackArea}>
                  <button type="button" className={styles.feedbackToggle} aria-expanded={expandedFeedback === item.id} onClick={() => setExpandedFeedback((current) => current === item.id ? null : item.id)}>
                    <span>Reviewer note <small>EXAMPLE</small></span>
                    <span className={styles.feedbackArrow} aria-hidden="true">{expandedFeedback === item.id ? "−" : "+"}</span>
                  </button>
                  {expandedFeedback === item.id && <p className={styles.feedbackText}>{item.feedback}</p>}
                </div>
              )}

              <div className={styles.cardFooter}>
                <span>Sent {item.dateLabel}</span>
                <time dateTime={item.submitted}>{item.submitted}</time>
              </div>
            </article>
          ))}
          {visibleItems.length === 0 && <p className={styles.emptyState}>No sample notes use this status.</p>}
        </div>
      </section>

      <p className={styles.bottomNote}>Example statuses are fictional. Real submissions will be private to their creator and authorized reviewers.</p>
    </div>
  );
}
