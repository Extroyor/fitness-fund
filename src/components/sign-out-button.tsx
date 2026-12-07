"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    await authClient.signOut();
    router.refresh();
    router.push("/sign-in");
  }

  return (
    <button onClick={handleSignOut} className="hover:cursor-pointer">
      Sign Out
    </button>
  );
}
