import Link from "next/link";
import { Suspense } from "react";
import { NavAuth } from "./nav-auth";
import { NavLinks } from "./nav-links";

export function Nav() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="text=xl font-bold tracking-tight text-gray-900"
        >
          Fitness Fund <span className="text-blue-600">Logo</span>
        </Link>

        {/* Desktop Nav Links */}
        <NavLinks />

        {/* Auth */}
        <div className="flex items-center gap-4">
          <Suspense>
            <NavAuth />
          </Suspense>
        </div>
      </div>
    </nav>
  );
}
