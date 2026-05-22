import { describe, expect, it } from "vitest";
import { registerSchema, taskSchema } from "@/lib/validators";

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
      dueDate: "2026-06-01T09:00",
    });
    expect(result.success).toBe(true);
  });
});
