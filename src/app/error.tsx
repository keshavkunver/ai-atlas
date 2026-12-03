"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="error-page">
      <h1>This view could not load.</h1>
      <p>Your atlas is still here. Try loading this view again.</p>
      <button className="primary-button" onClick={reset}>
        Try again
      </button>
      <Link href="/">Return to the world</Link>
    </main>
  );
}
