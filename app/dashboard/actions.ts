"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { fieldErrors, taskIdSchema, taskSchema, updateTaskSchema, updateTaskStatusSchema } from "@/lib/validators";
import { TaskStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type TaskFormState = {
  ok: boolean;
  message: string;
  errors: Record<string, string[]>;
  values: Record<string, string>;
};


async function getUserId() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  return session.user.id;
}

function formDataToValues(formData: FormData) {
  return {
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    course: String(formData.get("course") ?? ""),
    status: String(formData.get("status") ?? TaskStatus.TODO),
    priority: String(formData.get("priority") ?? "MEDIUM"),
    dueDate: String(formData.get("dueDate") ?? ""),
    dueTime: String(formData.get("dueTime") ?? ""),
  };
}

export async function createTask(_prevState: TaskFormState, formData: FormData): Promise<TaskFormState> {
  const userId = await getUserId();
  const values = formDataToValues(formData);
  const parsed = taskSchema.safeParse(values);

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      errors: fieldErrors(parsed.error),
      values,
    };
  }

  const dueDate = parsed.data.dueDate
    ? new Date(`${parsed.data.dueDate}T${parsed.data.dueTime || "23:59"}`)
    : null;

  const task = await prisma.task.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description || null,
      course: parsed.data.course || null,
      status: parsed.data.status,
      priority: parsed.data.priority,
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

  return {
    ok: true,
    message: `Task added: ${task.title}`,
    errors: {},
    values: {},
  };
}


export async function updateTask(_prevState: TaskFormState, formData: FormData): Promise<TaskFormState> {
  const userId = await getUserId();
  const values = {
    id: String(formData.get("id") ?? ""),
    ...formDataToValues(formData),
  };

  const parsed = updateTaskSchema.safeParse(values);

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields before saving.",
      errors: fieldErrors(parsed.error),
      values,
    };
  }

  const dueDate = parsed.data.dueDate
    ? new Date(`${parsed.data.dueDate}T${parsed.data.dueTime || "23:59"}`)
    : null;

  const task = await prisma.task.update({
    where: { id: parsed.data.id, ownerId: userId },
    data: {
      title: parsed.data.title,
      description: parsed.data.description || null,
      course: parsed.data.course || null,
      status: parsed.data.status,
      priority: parsed.data.priority,
      dueDate,
    },
  });

  await prisma.notification.create({
    data: {
      userId,
      title: "Task updated",
      message: `Task details saved: ${task.title}`,
      type: "SYSTEM",
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/tasks");

  return {
    ok: true,
    message: `Task saved: ${task.title}`,
    errors: {},
    values: {},
  };
}

export async function updateTaskStatus(formData: FormData) {
  const userId = await getUserId();
  const parsed = updateTaskStatusSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  const task = await prisma.task.update({
    where: { id: parsed.data.id, ownerId: userId },
    data: { status: parsed.data.status },
  });

  if (parsed.data.status === TaskStatus.DONE) {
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
  const parsed = taskIdSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  await prisma.task.delete({ where: { id: parsed.data.id, ownerId: userId } });
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/tasks");
}

export async function markNotificationRead(formData: FormData) {
  const userId = await getUserId();
  const parsed = taskIdSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  await prisma.notification.update({ where: { id: parsed.data.id, userId }, data: { read: true } });
  revalidatePath("/dashboard/notifications");
}

export async function markAllNotificationsRead() {
  const userId = await getUserId();
  await prisma.notification.updateMany({ where: { userId, read: false }, data: { read: true } });
  revalidatePath("/dashboard/notifications");
}
