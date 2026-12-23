import { NextResponse } from "next/server";
import { courses, createCourseSchema } from "@/lib/courses";

export async function GET() {
  return NextResponse.json({ courses });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const result = createCourseSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Invalid course data", issues: result.error.flatten() },
      { status: 400 },
    );
  }

  const course = {
    id: `course-${courses.length + 1}`,
    ...result.data,
  };
  courses.push(course);

  return NextResponse.json({ course }, { status: 201 });
}
