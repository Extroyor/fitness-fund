"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/goals", label: "Goals" },
  { href: "/check-in", label: "Check In" },
];

export function NavLinks() {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex items-center space-x-8">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`text-sm font-medium transition-colors ${
            pathname === link.href
              ? "text-blue-600"
              : "text-gray-700 hover:text-blue-600"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
