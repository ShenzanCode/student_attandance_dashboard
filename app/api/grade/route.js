import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { db } = await import('@/utils/index'); // Import the database connection
    const { gradesTable } = await import('@/utils/schema'); // Import the schema

    const grades = await db.select().from(gradesTable); // Fetch all grades from the database
        return NextResponse.json(grades); // Return the grades as a JSON response
  } catch (error) {
    console.error('Error fetching grades:', error); // Log any errors
    return new Response('Error fetching grades', { status: 500 }); // Return an error response
  }
}