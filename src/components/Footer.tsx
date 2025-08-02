import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-primary header-footer-bg">
      <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>Copyright © 2024 Radio Sakib Reborn. All rights reserved.</p>
        <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-foreground">
                Powered by Firebase & Next.js
            </Link>
        </div>
      </div>
    </footer>
  );
}
