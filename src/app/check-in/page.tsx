import SignOutButton from "@/components/sign-out-button";
import { Suspense } from "react";
import CheckinSkeleton from "./_components/checkin-skeleton";
import CheckinContent from "./_components/checkin-content";

export default function Goals() {
  return (
    <>
      <h1>Daily Check in</h1>

      <Suspense fallback={<CheckinSkeleton />}>
        <CheckinContent />
      </Suspense>
      <SignOutButton />
    </>
  );
}
