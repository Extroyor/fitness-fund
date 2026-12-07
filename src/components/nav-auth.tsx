import { getOptionalSession } from "@/lib/session";
import Link from "next/link";
import SignOutButton from "./sign-out-button";

export async function NavAuth() {
  const session = await getOptionalSession();

  return (
    <>
      {session ? (
        <>
          <Link
            href="/"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            {session.user.name}
          </Link>
          <SignOutButton />
        </>
      ) : (
        <Link
          href="/sign-in"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Sign In
        </Link>
      )}
    </>
  );
}
