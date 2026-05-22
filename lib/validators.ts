import { TaskPriority, TaskStatus } from "@prisma/client";
import { z } from "zod";

const todayAtStart = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};

const maxDate = () => {
  const date = new Date();
  date.setFullYear(date.getFullYear() + 2);
  date.setHours(23, 59, 59, 999);
  return date;
};

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name must be 60 characters or fewer"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter a valid email")
    .max(120, "Email must be 120 characters or fewer"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password must be 72 characters or fewer")
    .regex(/[A-Z]/, "Password must include at least one uppercase letter")
    .regex(/[a-z]/, "Password must include at least one lowercase letter")
    .regex(/[0-9]/, "Password must include at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must include at least one symbol"),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters").max(72, "Password must be 72 characters or fewer"),
});

export const taskSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Task title must be at least 3 characters")
      .max(80, "Task title must be 80 characters or fewer"),
    description: z
      .string()
      .trim()
      .max(500, "Description must be 500 characters or fewer")
      .optional()
      .or(z.literal("")),
    course: z
      .string()
      .trim()
      .max(60, "Course/module must be 60 characters or fewer")
      .optional()
      .or(z.literal("")),
    status: z.nativeEnum(TaskStatus).default(TaskStatus.TODO),
    priority: z.nativeEnum(TaskPriority).default(TaskPriority.MEDIUM),
    dueDate: z
      .string()
      .trim()
      .regex(/^$|^\d{4}-\d{2}-\d{2}$/, "Use a valid due date")
      .optional()
      .or(z.literal("")),
    dueTime: z
      .string()
      .trim()
      .regex(/^$|^([01]\d|2[0-3]):[0-5]\d$/, "Use a valid due time")
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (data.dueTime && !data.dueDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["dueDate"],
        message: "Choose a due date when adding a due time",
      });
    }

    if (!data.dueDate) return;

    const due = new Date(`${data.dueDate}T${data.dueTime || "23:59"}`);
    if (Number.isNaN(due.getTime())) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["dueDate"],
        message: "Use a valid due date",
      });
      return;
    }

    if (due < todayAtStart()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["dueDate"],
        message: "Due date cannot be in the past",
      });
    }

    if (due > maxDate()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["dueDate"],
        message: "Due date must be within the next 2 years",
      });
    }
  });

export const taskSearchSchema = z.object({
  q: z.string().trim().max(80, "Search text must be 80 characters or fewer").optional().default(""),
  status: z.union([z.literal(""), z.nativeEnum(TaskStatus)]).optional().default(""),
});

export const taskIdSchema = z.object({
  id: z.string().trim().min(1, "Task ID is required"),
});

export const updateTaskSchema = taskIdSchema.and(taskSchema);

export const updateTaskStatusSchema = taskIdSchema.extend({
  status: z.nativeEnum(TaskStatus),
});

export function fieldErrors(error: z.ZodError) {
  return error.flatten().fieldErrors as Record<string, string[]>;
}

export function formatZodError(error: z.ZodError) {
  return error.issues.map((issue) => issue.message).join(", ");
}
