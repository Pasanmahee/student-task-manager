import { describe, expect, it } from "vitest";
import { registerSchema, taskSchema, taskSearchSchema } from "@/lib/validators";

describe("validators", () => {
  it("accepts a valid registration payload", () => {
    const result = registerSchema.safeParse({
      name: "Demo Student",
      email: "demo@student.local",
      password: "Student@123",
    });
    expect(result.success).toBe(true);
  });

  it("rejects a weak password", () => {
    const result = registerSchema.safeParse({
      name: "Demo Student",
      email: "demo@student.local",
      password: "123",
    });
    expect(result.success).toBe(false);
  });

  it("accepts a valid task payload", () => {
    const result = taskSchema.safeParse({
      title: "Prepare presentation",
      description: "Create a demo",
      course: "Web Development",
      status: "TODO",
      priority: "HIGH",
      dueDate: "2026-06-01",
      dueTime: "09:00",
    });
    expect(result.success).toBe(true);
  });

  it("rejects task title that is too short", () => {
    const result = taskSchema.safeParse({
      title: "Go",
      status: "TODO",
      priority: "MEDIUM",
      dueDate: "",
      dueTime: "",
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid search status", () => {
    const result = taskSearchSchema.safeParse({ q: "react", status: "INVALID" });
    expect(result.success).toBe(false);
  });
});
