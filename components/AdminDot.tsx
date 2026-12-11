import Link from "next/link";
// A tiny, unlabeled dot. Looks decorative; admins know it opens the login.
export default function AdminDot() {
  return (
    <Link href="/admin/login" aria-hidden tabIndex={-1} prefetch={false}
      className="fixed right-1.5 top-1.5 z-50 h-2 w-2 rounded-full bg-stone-600/70 after:absolute after:-inset-2 after:content-['']" />
  );
}
