import SignOutButton from "@/components/sign-out-button";
import { Suspense } from "react";
import GoalsSkeleton from "./_components/checkin-skeleton";
import GoalsContent from "./_components/checkin-content";

export default function Goals() {
  return (
    <>
      <h1>Daily Check in</h1>

      <Suspense fallback={<GoalsSkeleton />}>
        <GoalsContent />
      </Suspense>
      <SignOutButton />
    </>
  );
}
