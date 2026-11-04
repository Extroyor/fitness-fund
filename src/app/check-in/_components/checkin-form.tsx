"use client";

import { useActionState } from "react";
import { saveCheckIn } from "../actions";
import { useState } from "react";
import Link from "next/link";

type CheckInFormProps = {
  goalSet: {
    goal1: string;
    goal2: string | null;
  } | null;

  todayCheckIn: {
    fitnessCompleted: boolean;
    fitnessNote: string | null;
    goal1Completed: boolean;
    goal1Note: string | null;
    goal2Completed: boolean;
    goal2Note: string | null;
    flexUsed: boolean;
    proofSupplied: string | null;
  } | null;

  yesterdayCheckIn: {
    fitnessCompleted: boolean;
    fitnessNote: string | null;
    goal1Completed: boolean;
    goal1Note: string | null;
    goal2Completed: boolean;
    goal2Note: string | null;
    flexUsed: boolean;
    proofSupplied: string | null;
  } | null;
};

export default function CheckinForm({
  goalSet,
  todayCheckIn,
  yesterdayCheckIn,
}: CheckInFormProps) {
  const hasGoals = goalSet !== null;
  const [day, setDay] = useState("today");
  const current = day === "today" ? todayCheckIn : yesterdayCheckIn;
  const [state, formAction, pending] = useActionState(saveCheckIn, {
    error: "",
  });
  return (
    <>

    {hasGoals && (
        <h1>
          Please set your goals for the month before logging your daily progress. <Link href="/goals">Set Goals</Link>
        </h1>
      )}

      <form action={formAction} key={day}>
        <select
          name="checkin-day"
          id="checkin-day"
          value={day}
          onChange={(e) => setDay(e.target.value)}
          disabled={!hasGoals}
        >
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
        </select>

        <label htmlFor="fitness-note">Fitness Activity</label>

        <input
          type="checkbox"
          id="fitness-completed"
          name="fitness-completed"
          defaultChecked={current?.fitnessCompleted ?? false}
          disabled={!hasGoals}
        />

        <label htmlFor="fitness-completed">Completed?</label>

        <input
          type="text"
          id="fitness-note"
          name="fitness-note"
          placeholder="e.g General workout or cardio"
          defaultValue={current?.fitnessNote ?? ""}
          disabled={!hasGoals}
        />

        <label htmlFor="goal1-note">Goal 1 Progress</label>

        <input
          type="checkbox"
          id="goal1-completed"
          name="goal1-completed"
          defaultChecked={current?.goal1Completed ?? false}
          disabled={!hasGoals}
        />
        <label htmlFor="goal1-completed">Completed?</label>

        <input
          type="text"
          id="goal1-note"
          name="goal1-note"
          placeholder={goalSet?.goal1 ?? ""}
          defaultValue={current?.goal1Note ?? ""}
          disabled={!hasGoals}
        />

        <label htmlFor="goal2-note">Goal 2 Progress</label>

        {goalSet?.goal2 && (
          <>
          <input
            type="checkbox"
            id="goal2-completed"
            name="goal2-completed"
            disabled={!hasGoals}
            defaultChecked={current?.goal2Completed ?? false}
          />
          <label htmlFor="goal2-completed">Completed?</label>

          <input
            type="text"
            id="goal2-note"
            name="goal2-note"
            placeholder={goalSet?.goal2 ?? ""}
            disabled={!hasGoals}
            defaultValue={current?.goal2Note ?? ""}
          />
        </>
        )}

        <input
          type="checkbox"
          id="flex-used"
          name="flex-used"
          disabled={!hasGoals}
          defaultChecked={current?.flexUsed ?? false}
        />
        <label htmlFor="flex-used">Used Flex Day?</label>

        <input
          type="checkbox"
          id="proof-supplied"
          name="proof-supplied"
          disabled={!hasGoals}
          defaultChecked={current?.proofSupplied != null}
        />

        <label htmlFor="proof-supplied">Proof Supplied?</label>

        {hasGoals && (
          <button type="submit" disabled={pending}>
            {pending ? "Saving..." : "Save Daily Log"}
          </button>
        )}

        {state.error && <p style={{ color: "red" }}>{state.error}</p>}
        {state.saved && <p style={{ color: "green" }}>Saved ✓</p>}
      </form>
    </>
  );
}
