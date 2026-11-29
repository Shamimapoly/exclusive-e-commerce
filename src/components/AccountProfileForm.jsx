"use client";

import { useState } from "react";

const initialProfile = {
  firstName: "Md",
  lastName: "Rimel",
  email: "rimelll@gmail.com",
  address: "Kingston, 5236, United State",
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const fieldClass =
  "h-[42px] w-full rounded bg-[#F5F5F5] px-4 text-sm outline-none transition-shadow focus:ring-2 focus:ring-[#DB4444]/40";

export default function AccountProfileForm() {
  const [profile, setProfile] = useState(initialProfile);
  const [notice, setNotice] = useState("");

  function updateField(event) {
    setProfile((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
    setNotice("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (profile.newPassword && !profile.currentPassword) {
      setNotice("Enter your current password to change your password.");
      return;
    }

    if (profile.newPassword !== profile.confirmPassword) {
      setNotice("New password and confirmation do not match.");
      return;
    }

    setNotice("Profile saving is not connected to an account service yet.");
  }

  function handleCancel() {
    setProfile(initialProfile);
    setNotice("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded bg-white px-6 py-7 shadow-[0_1px_13px_rgba(0,0,0,0.05)] sm:px-10 sm:py-8"
    >
      <h1 className="mb-5 text-lg font-medium text-[#DB4444]">
        Edit Your Profile
      </h1>

      <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        <label className="text-sm">
          <span className="mb-2 block">First Name</span>
          <input
            type="text"
            name="firstName"
            autoComplete="given-name"
            value={profile.firstName}
            onChange={updateField}
            className={fieldClass}
          />
        </label>
        <label className="text-sm">
          <span className="mb-2 block">Last Name</span>
          <input
            type="text"
            name="lastName"
            autoComplete="family-name"
            value={profile.lastName}
            onChange={updateField}
            className={fieldClass}
          />
        </label>
        <label className="text-sm">
          <span className="mb-2 block">Email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={profile.email}
            onChange={updateField}
            className={fieldClass}
          />
        </label>
        <label className="text-sm">
          <span className="mb-2 block">Address</span>
          <input
            type="text"
            name="address"
            autoComplete="street-address"
            value={profile.address}
            onChange={updateField}
            className={fieldClass}
          />
        </label>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-3 text-sm">Password Changes</legend>
        <div className="space-y-3">
          <input
            type="password"
            name="currentPassword"
            autoComplete="current-password"
            value={profile.currentPassword}
            onChange={updateField}
            placeholder="Current Password"
            aria-label="Current password"
            className={fieldClass}
          />
          <input
            type="password"
            name="newPassword"
            autoComplete="new-password"
            value={profile.newPassword}
            onChange={updateField}
            placeholder="New Password"
            aria-label="New password"
            className={fieldClass}
          />
          <input
            type="password"
            name="confirmPassword"
            autoComplete="new-password"
            value={profile.confirmPassword}
            onChange={updateField}
            placeholder="Confirm New Password"
            aria-label="Confirm new password"
            className={fieldClass}
          />
        </div>
      </fieldset>

      <div className="mt-5 flex flex-col-reverse items-stretch justify-end gap-3 sm:flex-row sm:items-center">
        {notice && (
          <p role="status" aria-live="polite" className="mr-auto text-sm text-[#DB4444]">
            {notice}
          </p>
        )}
        <button
          type="button"
          onClick={handleCancel}
          className="h-11 px-4 text-sm transition-colors hover:text-[#DB4444]"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="h-11 rounded bg-[#DB4444] px-6 text-sm font-medium text-white transition-colors hover:bg-[#c23a3a]"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
}
