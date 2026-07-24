import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-container-padding text-center">
      <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-surface-container-high">
        <Compass size={28} className="text-primary" />
      </span>
      <h1 className="text-headline-lg-mobile">Nothing here</h1>
      <p className="mt-2 max-w-xs text-body-lg text-on-surface-variant">
        That page slipped off the shelf. Let&apos;s get you back to the good
        stuff.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center justify-center rounded-xl bg-primary-container px-6 font-bold text-on-primary-container active:scale-95"
      >
        Back to home
      </Link>
    </main>
  );
}
