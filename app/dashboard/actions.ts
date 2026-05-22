"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { taskSchema } from "@/lib/validators";
import { TaskStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function getUserId() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  return session.user.id;
}

export async function createTask(formData: FormData) {
  const userId = await getUserId();
  const parsed = taskSchema.parse(Object.fromEntries(formData));
  const dueDate = parsed.dueDate
    ? new Date(`${parsed.dueDate}T${parsed.dueTime || "23:59"}`)
    : null;

  const task = await prisma.task.create({
    data: {
      title: parsed.title,
      description: parsed.description || null,
      course: parsed.course || null,
      status: parsed.status,
      priority: parsed.priority,
      dueDate,
      ownerId: userId,
    },
  });

  await prisma.notification.create({
    data: {
      userId,
      title: "Task created",
      message: `New task added: ${task.title}`,
      type: "TASK_CREATED",
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/tasks");
}

export async function updateTaskStatus(formData: FormData) {
  const userId = await getUserId();
  const id = String(formData.get("id"));
  const status = String(formData.get("status")) as TaskStatus;

  const task = await prisma.task.update({
    where: { id, ownerId: userId },
    data: { status },
  });

  if (status === TaskStatus.DONE) {
    await prisma.notification.create({
      data: {
        userId,
        title: "Task completed",
        message: `Great work! You completed: ${task.title}`,
        type: "TASK_COMPLETED",
      },
    });
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/tasks");
}

export async function deleteTask(formData: FormData) {
  const userId = await getUserId();
  const id = String(formData.get("id"));
  await prisma.task.delete({ where: { id, ownerId: userId } });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/tasks");
}

export async function markNotificationRead(formData: FormData) {
  const userId = await getUserId();
  const id = String(formData.get("id"));
  await prisma.notification.update({ where: { id, userId }, data: { read: true } });
  revalidatePath("/dashboard/notifications");
}

export async function markAllNotificationsRead() {
  const userId = await getUserId();
  await prisma.notification.updateMany({ where: { userId, read: false }, data: { read: true } });
  revalidatePath("/dashboard/notifications");
}
