import { describe, expect, it } from "vitest";
import { createCourseSchema, courseSchema } from "./courses";

describe("course schemas", () => {
  it("accepts valid course data", () => {
    const course = {
      title: "Introduction to TypeScript",
      description: "Learn the fundamentals of strongly typed JavaScript.",
      category: "Development",
      level: "Beginner" as const,
      duration: "6 weeks",
      lessons: 24,
      progress: 0,
    };

    expect(createCourseSchema.parse(course)).toEqual(course);
  });

  it("rejects invalid progress", () => {
    expect(
      courseSchema.safeParse({
        id: "course-test",
        title: "TypeScript",
        description: "Learn strongly typed JavaScript.",
        category: "Development",
        level: "Beginner",
        duration: "6 weeks",
        lessons: 24,
        progress: 101,
      }).success,
    ).toBe(false);
  });
});
