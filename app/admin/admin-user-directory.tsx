"use client";

import { useMemo, useState } from "react";

type AdminUserIconName = "search" | "camera" | "shield";

function IconForAdmin({ name }: { name: AdminUserIconName }) {
  const shapes = {
    search: <><circle cx="10.8" cy="10.8" r="6.3" /><path d="m16 16 4.2 4.2" /></>,
    camera: <><path d="M4 8h3l1.5-2h7L17 8h3v10H4z" /><circle cx="12" cy="13" r="3" /></>,
    shield: <><path d="M12 3 19 6v5c0 4.5-2.8 8-7 10-4.2-2-7-5.5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  };
  return <svg className="admin-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]}</svg>;
}

const SAMPLE_USERS = [
  { name: "Mira Rawat", email: "mira@example.com", instagram: "@miratravels", joined: "Nov 12", avatar: "MR" },
  { name: "Aarav Mehta", email: "aarav@example.com", instagram: "", joined: "Nov 10", avatar: "AM" },
  { name: "Anaya Sharma", email: "anaya@example.com", instagram: "@anaya.outdoors", joined: "Nov 08", avatar: "AS" },
  { name: "Kabir Joshi", email: "kabir@example.com", instagram: "", joined: "Nov 06", avatar: "KJ" },
  { name: "Isha Kapoor", email: "isha@example.com", instagram: "@ishawanders", joined: "Nov 03", avatar: "IK" },
  { name: "Dev Nair", email: "dev@example.com", instagram: "", joined: "Oct 29", avatar: "DN" },
];

export function AdminUserDirectory() {
  const [query, setQuery] = useState("");
  const instagramCount = SAMPLE_USERS.filter((user) => user.instagram).length;
  const filteredUsers = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return SAMPLE_USERS;
    return SAMPLE_USERS.filter((user) => `${user.name} ${user.email} ${user.instagram}`.toLocaleLowerCase().includes(normalized));
  }, [query]);

  return (
    <section className="admin-widget admin-users-widget" id="people" aria-labelledby="admin-users-title" data-scroll-reveal="depth">
      <div className="admin-widget-heading admin-users-heading">
        <div><p className="admin-eyebrow">COMMUNITY · SAMPLE DATA</p><h2 id="admin-users-title">People on the trail</h2><p>Search preview profiles and see who shared an Instagram username.</p></div>
        <span className="admin-instagram-count"><strong>{instagramCount}</strong><span>of {SAMPLE_USERS.length} sample users<br />added Instagram</span></span>
      </div>
      <label className="admin-user-search">
        <IconForAdmin name="search" />
        <span className="sr-only">Search sample users by name, email, or Instagram username</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search a name or Instagram username" autoComplete="off" />
        {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear user search">Clear</button>}
      </label>
      <p className="admin-user-results" aria-live="polite">{filteredUsers.length} matching sample {filteredUsers.length === 1 ? "profile" : "profiles"}</p>
      <div className="admin-user-list">
        {filteredUsers.length ? filteredUsers.map((user) => (
          <article className="admin-user-row" key={user.email}>
            <span className="admin-user-avatar" aria-hidden="true">{user.avatar}</span>
            <span className="admin-user-identity"><strong>{user.name}</strong><small>{user.email}</small></span>
            <span className={`admin-user-instagram${user.instagram ? " has-instagram" : ""}`}><IconForAdmin name="camera" />{user.instagram || "Not added"}</span>
            <time>{user.joined}</time>
          </article>
        )) : <p className="admin-user-empty">No sample profiles match “{query}”. Try a name or username.</p>}
      </div>
      <p className="admin-user-privacy"><IconForAdmin name="shield" /> Fictional preview profiles only. Real names, email addresses, and social details require verified admin access.</p>
    </section>
  );
}
