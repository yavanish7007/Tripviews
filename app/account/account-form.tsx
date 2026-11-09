"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type AccountMode = "signin" | "create";

const avatarOptions = Array.from({ length: 13 }, (_, index) => ({
  id: index + 1,
  src: `/Avatars/thumbs/avatar-${index + 1}.webp`,
  label: `Avatar ${index + 1}`,
}));

export default function AccountForm() {
  const [mode, setMode] = useState<AccountMode>("signin");
  const [selectedAvatar, setSelectedAvatar] = useState(1);
  const [notice, setNotice] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const fieldsRef = useRef<HTMLDivElement>(null);

  function previewAction() {
    if (!fieldsRef.current) return;
    const fields = Array.from(fieldsRef.current.querySelectorAll<HTMLInputElement>("input"));
    const requiredFields = fields.filter((field) => field.required);
    const invalid = requiredFields.find((field) => !field.checkValidity());
    if (invalid) {
      invalid.reportValidity();
      return;
    }
    fields.forEach((field) => { field.value = ""; });
    setNotice("This is only a preview—nothing was sent or saved. Account access will be connected later.");
  }

  function switchMode(nextMode: AccountMode) {
    setMode(nextMode);
    setNotice("");
    if (fieldsRef.current) fieldsRef.current.querySelectorAll<HTMLInputElement>("input").forEach((field) => { field.value = ""; });
  }

  return (
    <section className="account-card" aria-label="Account access preview">
      <div className="account-card-top">
        <div><p className="eyebrow">Welcome to TripViews</p><h2>{mode === "signin" ? "Come on in." : "Make it yours."}</h2></div>
        <span className="account-card-mark" aria-hidden="true">↗</span>
      </div>
      <div className="account-mode-switch" role="tablist" aria-label="Account mode">
        <button type="button" role="tab" aria-selected={mode === "signin"} onClick={() => switchMode("signin")}>Sign in</button>
        <button type="button" role="tab" aria-selected={mode === "create"} onClick={() => switchMode("create")}>Create account</button>
      </div>

      {mode === "create" && (
        <section className="account-avatar-picker" aria-labelledby="account-avatar-heading">
          <div className="account-avatar-preview">
            <Image
              src={avatarOptions[selectedAvatar - 1].src}
              alt={`${avatarOptions[selectedAvatar - 1].label} profile preview`}
              width={72}
              height={72}
              sizes="72px"
            />
            <div>
              <h3 id="account-avatar-heading">Choose your avatar</h3>
              <p>Your profile, your way.</p>
            </div>
          </div>
          <div className="account-avatar-options" role="group" aria-label="Available profile avatars">
            {avatarOptions.map((avatar) => (
              <button
                className="account-avatar-option"
                key={avatar.id}
                type="button"
                aria-label={`Choose ${avatar.label}`}
                aria-pressed={selectedAvatar === avatar.id}
                onClick={() => setSelectedAvatar(avatar.id)}
              >
                <Image src={avatar.src} alt="" width={44} height={44} sizes="44px" />
              </button>
            ))}
          </div>
          <p className="account-avatar-note">Preview only. Your choice stays on this screen and isn’t saved.</p>
        </section>
      )}

      <div className="account-fields" ref={fieldsRef}>
        <label className="account-field">Email address<input type="email" name="email" autoComplete="off" inputMode="email" placeholder="you@example.com" required aria-label="Email address (preview only)" /></label>
        <label className="account-field">Password
          <span className="account-password-wrap"><input type={showPassword ? "text" : "password"} name="password" autoComplete="off" placeholder="At least 8 characters" required minLength={8} aria-label="Password (preview only)" /><button type="button" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? "Hide" : "Show"}</button></span>
        </label>
        {mode === "create" && <label className="account-field">Instagram username <span className="account-optional">Optional</span><input type="text" name="instagram" autoComplete="off" maxLength={31} pattern="@?[A-Za-z0-9._]{1,30}" placeholder="@yourusername" aria-label="Optional Instagram username" /><small>Profile information only—not a login. Private by default; public visibility is undecided.</small></label>}
      </div>

      {mode === "signin" && <button className="account-recovery" type="button" onClick={() => setNotice("Password recovery is not connected yet, so no email was sent.")}>Forgot password?</button>}
      <button className="account-submit" type="button" onClick={previewAction}>{mode === "signin" ? "Sign in" : "Create account"}<span aria-hidden="true">↗</span></button>
      <p className="account-consent">By continuing, you’ll be able to save places and trips to your own account.</p>
      <p className="account-status" role="status" aria-live="polite">{notice}</p>
    </section>
  );
}
