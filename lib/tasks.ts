import { Task, TaskStatus } from "@prisma/client";

export function isTaskOverdue(task: Pick<Task, "dueDate" | "status">) {
  return Boolean(task.dueDate && task.status !== TaskStatus.DONE && task.dueDate < new Date());
}

export function getTaskStats(tasks: Pick<Task, "status">[]) {
  return {
    total: tasks.length,
    todo: tasks.filter((task) => task.status === TaskStatus.TODO).length,
    inProgress: tasks.filter((task) => task.status === TaskStatus.IN_PROGRESS).length,
    done: tasks.filter((task) => task.status === TaskStatus.DONE).length,
  };
}
