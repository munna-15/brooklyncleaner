import Link from "next/link";
export default function NotFound() {
  return (
    <main className="flex min-h-[80svh] flex-col items-center justify-center bg-ink px-6 text-center text-white">
      <p className="font-display text-8xl font-light text-accent">404</p>
      <h1 className="mt-4 font-display text-4xl font-light">This page has been tidied away.</h1>
      <Link href="/" className="btn-primary mt-8">Back to home</Link>
    </main>
  );
}
