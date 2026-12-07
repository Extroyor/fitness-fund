"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { revalidatePath } from "next/cache";
import * as z from "zod";
import { getToday, getYesterday, getMonthStart } from "@/lib/dates";
import { FLEX_DAYS_PER_SEASON } from "@/lib/rules";

const CheckInSchema = z.object({
  checkInDay: z.enum(["today", "yesterday"]),
  fitnessCompleted: z
    .literal("on")
    .nullable()
    .transform((val) => val === "on"),
  fitnessNote: z
    .string()
    .trim()
    .max(500, "Fitness note must be less than 500 characters"),
  goal1Completed: z
    .literal("on")
    .nullable()
    .transform((val) => val === "on"),
  goal1Note: z
    .string()
    .trim()
    .max(500, "Goal 1 note must be less than 500 characters"),
  goal2Completed: z
    .literal("on")
    .nullable()
    .transform((val) => val === "on"),
  goal2Note: z
    .string()
    .trim()
    .max(500, "Goal 2 note must be less than 500 characters")
    .nullable(),
  flexUsed: z
    .literal("on")
    .nullable()
    .transform((val) => val === "on"),
  proofSupplied: z
    .literal("on")
    .nullable()
    .transform((val) => val === "on"),
});

type CheckInState = { error: string; saved?: boolean };

export async function saveCheckIn(
  prevState: CheckInState,
  formData: FormData,
): Promise<CheckInState> {
  const session = await getSession();

  const parsed = CheckInSchema.safeParse({
    checkInDay: formData.get("checkin-day"),
    fitnessCompleted: formData.get("fitness-completed"),
    fitnessNote: formData.get("fitness-note"),
    goal1Completed: formData.get("goal1-completed"),
    goal1Note: formData.get("goal1-note"),
    goal2Completed: formData.get("goal2-completed"),
    goal2Note: formData.get("goal2-note"),
    flexUsed: formData.get("flex-used"),
    proofSupplied: formData.get("proof-supplied"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const {
    checkInDay,
    fitnessCompleted,
    fitnessNote,
    goal1Completed,
    goal1Note,
    goal2Completed,
    goal2Note,
    flexUsed,
    proofSupplied,
  } = parsed.data;

  const today = getToday();
  const yesterday = getYesterday();

  const checkInDate = checkInDay === "today" ? today : yesterday;

  const monthStart = getMonthStart(checkInDate);

  const season = await prisma.season.findFirst({
    where: {
      startDate: { lte: today },
      endDate: { gte: today },
    },
  });

  if (!season) {
    return { error: "No active season found for the current month." };
  }

  const existingGoalSet = await prisma.goalSet.findFirst({
    where: {
      userId: session.user.id,
      effectiveFrom: monthStart,
    },
  });

  if (!existingGoalSet) {
    return { error: "Please set your goals for the month first." };
  }

  if (flexUsed) {
    const existing = await prisma.checkIn.findUnique({
      where: { userId_date: { userId: session.user.id, date: checkInDate } },
    });
    if (!existing?.flexUsed) {
      const used = await prisma.checkIn.count({
        where: { userId: session.user.id, seasonId: season.id, flexUsed: true },
      });
      if (used >= FLEX_DAYS_PER_SEASON) {
        return { error: "You have reached the maximum number of flex days." };
      }
    }
  }

  await prisma.checkIn.upsert({
    where: { userId_date: { userId: session.user.id, date: checkInDate } },
    create: {
      userId: session.user.id,
      seasonId: season.id,
      date: checkInDate,
      fitnessCompleted: fitnessCompleted,
      fitnessNote: fitnessNote || null,
      goal1Completed: goal1Completed,
      goal1Note: goal1Note || null,
      goal2Completed: existingGoalSet.goal2 ? goal2Completed : false,
      goal2Note: existingGoalSet.goal2 ? goal2Note || null : null,
      flexUsed: flexUsed,
      proofStatus: proofSupplied ? "PENDING" : null,
    },
    update: {
      fitnessCompleted: fitnessCompleted,
      fitnessNote: fitnessNote || null,
      goal1Completed: goal1Completed,
      goal1Note: goal1Note || null,

      goal2Completed: goal2Completed,
      goal2Note: goal2Note || null,
      flexUsed: flexUsed,
      proofStatus: proofSupplied ? "PENDING" : null,
    },
  });

  revalidatePath("/check-in");
  return { error: "", saved: true };
}
