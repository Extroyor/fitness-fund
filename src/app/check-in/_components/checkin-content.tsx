import GoalsForm from "./checkin-form";
import { getSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";

export default async function CheckInContent() {
  const session = await getSession();

  const now = new Date();
  const today = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );

  const yesterday = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1),
  );

  const monthStart = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1),
  );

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

  const todayCheckIn = todayCheckInSet
    ? {
        fitnessCompleted: todayCheckInSet.fitnessCompleted,
        fitnessNote: todayCheckInSet.fitnessNote,
        goal1Completed: todayCheckInSet.goal1Completed,
        goal1Note: todayCheckInSet.goal1Note,
        goal2Completed: todayCheckInSet.goal2Completed ?? null,
        goal2Note: todayCheckInSet.goal2Note ?? null,
        flexUsed: todayCheckInSet.flexUsed,
        proofSupplied: todayCheckInSet?.proofStatus,
      }
    : null;

  const yesterdayCheckIn = yesterdayCheckInSet
    ? {
        fitnessCompleted: yesterdayCheckInSet.fitnessCompleted,
        fitnessNote: yesterdayCheckInSet.fitnessNote,
        goal1Completed: yesterdayCheckInSet.goal1Completed,
        goal1Note: yesterdayCheckInSet.goal1Note,
        goal2Completed: yesterdayCheckInSet.goal2Completed ?? null,
        goal2Note: yesterdayCheckInSet.goal2Note ?? null,
        flexUsed: yesterdayCheckInSet.flexUsed,
        proofSupplied: yesterdayCheckInSet?.proofStatus,
      }
    : null;

  return <GoalsForm goalSet={goals} todayCheckIn={todayCheckIn} yesterdayCheckIn={yesterdayCheckIn} />;
}
