"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const fields = [
  { name: "name", type: "text", placeholder: "Name", autoComplete: "name" },
  { name: "identifier", type: "text", placeholder: "Email or Phone Number", autoComplete: "username" },
  { name: "password", type: "password", placeholder: "Password", autoComplete: "new-password" },
];

const MAX_SIZE = 2 * 1024 * 1024; // 2MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

function GoogleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
      <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 010-9.4l-7.9-6.1a24 24 0 000 21.6l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}

export default function SignUpForm() {
  const [values, setValues] = useState({ name: "", identifier: "", password: "" });
  const [loading, setLoading] = useState(false);

  // Image field state
  const fileRef = useRef(null);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [imageError, setImageError] = useState("");

  // Free the temporary preview URL when it changes or the component unmounts
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  function onImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setImageError("Please choose a PNG, JPG or WebP image.");
      e.target.value = "";
      return;
    }
    if (file.size > MAX_SIZE) {
      setImageError("Image must be 2MB or smaller.");
      e.target.value = "";
      return;
    }

    setImageError("");
    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  function removeImage() {
    setImage(null);
    setPreview("");
    setImageError("");
    if (fileRef.current) fileRef.current.value = "";
  }

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("identifier", values.identifier);
      formData.append("password", values.password);
      if (image) formData.append("image", image);

      // TODO: replace with your API call, e.g.
      // await fetch("/api/register", { method: "POST", body: formData });
      console.log("Create account:", Object.fromEntries(formData));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[371px]">
      <h1 className="font-[family-name:var(--font-inter)] text-3xl font-medium leading-[48px] tracking-wider sm:text-4xl sm:leading-[48px]">
        Create an account
      </h1>
      <p className="mt-4 text-base">Enter your details below</p>

      <form onSubmit={onSubmit} className="mt-12">
        <div className="space-y-10">
          {fields.map((f) => (
            <input
              key={f.name}
              name={f.name}
              type={f.type}
              required
              value={values[f.name]}
              onChange={onChange}
              placeholder={f.placeholder}
              autoComplete={f.autoComplete}
              aria-label={f.placeholder}
              className="w-full border-0 border-b border-black/40 bg-transparent px-0 pb-2 text-base outline-none transition-colors placeholder:text-black/40 focus:border-black"
            />
          ))}

          {/* Profile image (optional) - same underline style as the other fields */}
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-black/40 pb-2">
              <div className="flex min-w-0 items-center gap-3">
                {preview && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={preview} alt="Selected profile preview" className="h-6 w-6 shrink-0 rounded-full object-cover" />
                )}
                <span className={`truncate text-base ${image ? "text-black" : "text-black/40"}`}>
                  {image ? image.name : "Profile Image (optional)"}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-4 text-sm">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="text-black/70 underline underline-offset-4 hover:text-black"
                >
                  {image ? "Change" : "Upload"}
                </button>
                {image && (
                  <button
                    type="button"
                    onClick={removeImage}
                    className="text-[#DB4444] underline underline-offset-4"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
            {imageError && (
              <p role="alert" className="mt-2 text-xs text-[#DB4444]">
                {imageError}
              </p>
            )}
            <input
              ref={fileRef}
              type="file"
              name="image"
              accept="image/png,image/jpeg,image/webp"
              onChange={onImageChange}
              className="sr-only"
              tabIndex={-1}
              aria-hidden="true"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-10 w-full rounded bg-[#DB4444] px-4 py-4 text-base font-medium text-white transition-colors hover:bg-[#c23a3a] disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>

        <button
          type="button"
          className="mt-4 flex w-full items-center justify-center gap-4 rounded border border-black/40 px-4 py-4 text-base transition-colors hover:bg-black/5"
        >
          <GoogleIcon />
          Sign up with Google
        </button>
      </form>

      <p className="mt-8 flex flex-wrap items-center justify-center gap-3 text-base text-black/70">
        Already have account?
        <Link
          href="/login"
          className="rounded bg-[#DB4444] px-4 py-2 text-white transition-colors hover:bg-[#c23a3a]"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}