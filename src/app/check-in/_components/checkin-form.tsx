"use client";

import { useActionState } from "react";
import { saveCheckIn } from "../actions";
import { useState } from "react";
import Link from "next/link";

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldLegend,
} from "@/components/ui/field";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import { Card, CardHeader, CardTitle } from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type CheckInData = {
  fitnessCompleted: boolean;
  fitnessNote: string | null;
  goal1Completed: boolean;
  goal1Note: string | null;
  goal2Completed: boolean;
  goal2Note: string | null;
  flexUsed: boolean;
  proofSupplied: string | null;
} | null;

type CheckInFormProps = {
  goalSet: {
    goal1: string;
    goal2: string | null;
  } | null;

  todayCheckIn: CheckInData | null;

  yesterdayCheckIn: CheckInData | null;

  flexRemaining: number;
};

export default function CheckInForm({
  goalSet,
  todayCheckIn,
  yesterdayCheckIn,
  flexRemaining,
}: CheckInFormProps) {
  const hasGoals = goalSet !== null;
  const [day, setDay] = useState("today");
  const current = day === "today" ? todayCheckIn : yesterdayCheckIn;
  const [state, formAction, pending] = useActionState(saveCheckIn, {
    error: "",
  });
  return (
    <>
      {!hasGoals && (
        <Alert variant="destructive">
          <AlertTitle>No Goals Set</AlertTitle>
          <AlertDescription>
            Please set your goals for the month before logging your daily
            progress. <Link href="/goals">Set Goals</Link>
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>Daily Check In</CardHeader>
        <form action={formAction} key={day}>
          <FieldGroup>
            <FieldSet>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="checkin-day">Check-in Day</FieldLabel>
                  <Select
                    name="checkin-day"
                    id="checkin-day"
                    value={day}
                    onValueChange={(value) =>
                      setDay(value as "today" | "yesterday")
                    }
                    disabled={!hasGoals}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="yesterday">Yesterday</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>

                {/* Fitness Activity */}
                <Field orientation="horizontal">
                  <Checkbox
                    id="fitness-completed"
                    name="fitness-completed"
                    defaultChecked={current?.fitnessCompleted ?? false}
                    disabled={!hasGoals}
                  />
                  <FieldLabel htmlFor="fitness-completed">
                    Fitness Activity
                  </FieldLabel>
                </Field>

                <Field>
                  <FieldLabel htmlFor="fitness-note">
                    Fitness Note:
                  </FieldLabel>
                  <Input
                    type="text"
                    id="fitness-note"
                    name="fitness-note"
                    placeholder="e.g General workout or cardio"
                    defaultValue={current?.fitnessNote ?? ""}
                    disabled={!hasGoals}
                  />
                </Field>

                {/* Goal 1 */}
                <Field orientation="horizontal">
                  <Checkbox
                    id="goal1-completed"
                    name="goal1-completed"
                    defaultChecked={current?.goal1Completed ?? false}
                    disabled={!hasGoals}
                  />
                  <FieldLabel htmlFor="goal1-completed">
                    Goal 1 Progress
                  </FieldLabel>
                </Field>

                <Field>
                  <FieldLabel htmlFor="goal1-note">Goal 1 Note:</FieldLabel>
                  <Input
                    type="text"
                    id="goal1-note"
                    name="goal1-note"
                    placeholder="e.g I ate 3 meals today"
                    defaultValue={current?.goal1Note ?? ""}
                    disabled={!hasGoals}
                  />
                </Field>

                {/* Goal 2 */}
                <Field orientation="horizontal">
                  <Checkbox
                    id="goal2-completed"
                    name="goal2-completed"
                    defaultChecked={current?.goal2Completed ?? false}
                    disabled={!hasGoals}
                  />
                  <FieldLabel htmlFor="goal2-completed">
                    Goal 2 Progress
                  </FieldLabel>
                </Field>

                <Field>
                  <FieldLabel htmlFor="goal2-note">Goal 2 Note:</FieldLabel>
                  <Input
                    type="text"
                    id="goal2-note"
                    name="goal2-note"
                    placeholder="e.g I ate 3 meals today"
                    defaultValue={current?.goal2Note ?? ""}
                    disabled={!hasGoals}
                  />
                </Field>

                {/* Flex Used */}
                <Field orientation="horizontal">
                  <Checkbox
                    id="flex-used"
                    name="flex-used"
                    defaultChecked={current?.flexUsed ?? false}
                    disabled={
                      !hasGoals && flexRemaining === 0 && !current?.flexUsed
                    }
                  />
                  <FieldLabel htmlFor="flex-used">
                    Used Flex Day? ({flexRemaining} remaining)
                  </FieldLabel>
                </Field>

                {/* Proof Supplied */}
                <Field orientation="horizontal">
                  <Checkbox id="proof-supplied" name="proof-supplied" />
                  <FieldLabel htmlFor="proof-supplied">
                    Proof Supplied?
                  </FieldLabel>
                </Field>
              </FieldGroup>
            </FieldSet>
          </FieldGroup>

          {/* Submit Button */}
          {hasGoals && (
            <Button type="submit" disabled={pending}>
              {pending ? "Saving..." : "Save Daily Log"}
            </Button>
          )}{" "}

          {/* Error Message */}
          {state.error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          {/* Success Message */}
          {state.saved && (
            <Alert variant="default">
              <AlertTitle>Success</AlertTitle>
              <AlertDescription>Check-in saved successfully!</AlertDescription>
            </Alert>
          )}
          {/* <select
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
        {goalSet?.goal2 && (
          <>
            <label htmlFor="goal2-note">Goal 2 Progress</label>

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
          disabled={!hasGoals || (flexRemaining === 0 && !current?.flexUsed)}
          defaultChecked={current?.flexUsed ?? false}
        />
        <label htmlFor="flex-used">
          Used Flex Day? {`(${flexRemaining} remaining)`}
        </label>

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
        {state.saved && <p style={{ color: "green" }}>Saved ✓</p>} */}
        </form>
      </Card>
    </>
  );
}
