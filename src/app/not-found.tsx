import Link from "next/link";
export default function NotFound() {
  return (
    <main className="error-page">
      <h1>Uncharted territory.</h1>
      <p>This route is outside the atlas.</p>
      <Link href="/">Open World Explorer</Link>
    </main>
  );
}
