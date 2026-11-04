import CheckinForm from "./checkin-form";
import { getSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { getToday, getYesterday, getMonthStart } from "@/lib/dates";
import type { CheckInData } from "./checkin-form";
import type { CheckIn } from "@/generated/prisma/client";

function toFormCheckIn(row: CheckIn | null): CheckInData | null {
  if (!row) return null;
  return {
    fitnessCompleted: row.fitnessCompleted,
    fitnessNote: row.fitnessNote ?? null,
    goal1Completed: row.goal1Completed,
    goal1Note: row.goal1Note ?? null,
    goal2Completed: row.goal2Completed,
    goal2Note: row.goal2Note ?? null,
    flexUsed: row.flexUsed,
    proofSupplied: row.proofStatus ?? null,
  };
}

export default async function CheckInContent() {
  const session = await getSession();

  const today = getToday();
  const yesterday = getYesterday();
  const monthStart = getMonthStart(today);

  const [goalSet, todayCheckInSet, yesterdayCheckInSet] = await Promise.all([
    prisma.goalSet.findFirst({
      where: {
        userId: session.user.id,
        effectiveFrom: monthStart,
      },
    }),

    prisma.checkIn.findUnique({
      where: {
        userId_date: {
          userId: session.user.id,
          date: today,
        },
      },
    }),

    prisma.checkIn.findUnique({
      where: {
        userId_date: {
          userId: session.user.id,
          date: yesterday,
        },
      },
    }),
  ]);

  const goals = goalSet
    ? {
        goal1: goalSet.goal1,
        goal2: goalSet.goal2 ?? null,
      }
    : null;

  const todayCheckIn = toFormCheckIn(todayCheckInSet);

  const yesterdayCheckIn = toFormCheckIn(yesterdayCheckInSet);

  return (
    <CheckinForm
      goalSet={goals}
      todayCheckIn={todayCheckIn}
      yesterdayCheckIn={yesterdayCheckIn}
    />
  );
}
