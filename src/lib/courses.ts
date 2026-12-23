import { z } from "zod";

export const courseSchema = z.object({
  id: z.string().min(1),
  title: z.string().trim().min(2).max(100),
  description: z.string().trim().min(10).max(500),
  category: z.string().trim().min(2).max(50),
  level: z.enum(["Beginner", "Intermediate", "Advanced"]),
  duration: z.string().trim().min(2).max(30),
  lessons: z.number().int().positive(),
  progress: z.number().int().min(0).max(100).default(0),
});

export const createCourseSchema = courseSchema.omit({ id: true });

export type Course = z.infer<typeof courseSchema>;
export type CreateCourseInput = z.infer<typeof createCourseSchema>;

export const courses: Course[] = [
  {
    id: "course-1",
    title: "The Complete Web Development Bootcamp",
    description: "Build modern, responsive web applications from the ground up.",
    category: "Development",
    level: "Beginner",
    duration: "12 weeks",
    lessons: 48,
    progress: 68,
  },
  {
    id: "course-2",
    title: "Product Design Fundamentals",
    description: "Learn practical research, UX, and interface design principles.",
    category: "Design",
    level: "Intermediate",
    duration: "8 weeks",
    lessons: 32,
    progress: 42,
  },
  {
    id: "course-3",
    title: "Data Science for Beginners",
    description: "Explore data analysis, visualization, and practical statistics.",
    category: "Data Science",
    level: "Beginner",
    duration: "10 weeks",
    lessons: 40,
    progress: 15,
  },
];
