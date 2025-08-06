import { db } from "@/utils";
import { attendancesTable, studentsTable } from "@/utils/schema";
import { eq, and, or, isNull, like } from "drizzle-orm"; // Added 'and' import
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
      const { searchParams } = new URL(req.url);
      const grade = searchParams.get("grade");
      const month = searchParams.get("month"); // Format: YYYY-MM
  
      if (!grade || !month) {
        return NextResponse.json(
          { error: "Missing 'grade' or 'month' parameter" },
          { status: 400 }
        );
      }
  
      const result = await db
        .select({
          name: studentsTable.name,
          present: attendancesTable.present,
          day: attendancesTable.day,
          date: attendancesTable.date,
          grade: studentsTable.grade,
          studentId: studentsTable.id,
          attendanceId: attendancesTable.id,
        })
        .from(studentsTable)
        .leftJoin(attendancesTable, eq(studentsTable.id, attendancesTable.student_id))
        .where(
          and(
            eq(studentsTable.grade, grade),
            or(
              like(attendancesTable.date, `${month}%`), // Filter for dates in selected month
              isNull(attendancesTable.date) // Optional: include students with no attendance yet
            )
          )
        );
  
      return NextResponse.json(result);
    } catch (error) {
      console.error("GET attendance error:", error);
      return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
  }
  

//post the data
export async function POST(req,res) {
    try {
        const data = await req.json();

        const result = await db
            .insert(attendancesTable)
            .values({
                student_id: data.student_id,
                present: data.present,
                date: data.date,
                day: data.day,
            })
        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}