import { describe, expect, it, vi } from "vitest";
import { TaskStatus } from "@prisma/client";
import { getTaskStats, isTaskOverdue } from "@/lib/tasks";

describe("task helpers", () => {
  it("calculates task stats", () => {
    const stats = getTaskStats([
      { status: TaskStatus.TODO },
      { status: TaskStatus.IN_PROGRESS },
      { status: TaskStatus.DONE },
      { status: TaskStatus.DONE },
    ]);
    expect(stats).toEqual({ total: 4, todo: 1, inProgress: 1, done: 2 });
  });

  it("detects overdue tasks", () => {
    vi.setSystemTime(new Date("2026-05-22T10:00:00Z"));
    expect(isTaskOverdue({ dueDate: new Date("2026-05-20T10:00:00Z"), status: TaskStatus.TODO })).toBe(true);
    expect(isTaskOverdue({ dueDate: new Date("2026-05-20T10:00:00Z"), status: TaskStatus.DONE })).toBe(false);
    vi.useRealTimers();
  });
});
