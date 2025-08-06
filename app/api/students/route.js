import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
export async function GET() {
  try {
    const { db } = await import('@/utils/index'); // Database connection
    const { studentsTable} = await import('@/utils/schema');

    const students = await db.select().from(studentsTable); // Fetch all grades from the database
        return NextResponse.json(students);
  } catch (error) {
    console.error('Error fetching students:', error);
    return new Response(JSON.stringify({ error: 'Internal server error while fetching students' }), { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { db } = await import('@/utils/index'); // Database connection
    const { studentsTable } = await import('@/utils/schema'); // Schema

    // Parse request body
    const body = await req.json();
    const { name, grade, address, contact } = body;

    // Validate required fields
    if (!name || !grade || !address || !contact) {
      return new Response(JSON.stringify({ error: 'Missing required fields (name, grade, address, contact)' }), { status: 400 });
    }

        // Insert new student into the database
        const newStudent = await db.insert(studentsTable).values({
                name,
                grade,
                address,
                contact,
                });

        return NextResponse.json(newStudent); // Return the newly created student as a JSON response
  } catch (error) {
    console.error('Error adding student:', error);
    return new Response(JSON.stringify({ error: 'Internal server error while adding student' }), { status: 500 });
  }
}


export async function DELETE(req) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get('id'); // Get the ID from the query parameters

  // Validate ID
  if (!id) {
    return new Response(JSON.stringify({ error: 'Missing required field (id)' }), { status: 400 });
  }

  const studentId = parseInt(id, 10); // Convert ID to a number

  // Check if studentId is valid
  if (isNaN(studentId)) {
    return new Response(JSON.stringify({ error: 'Invalid ID provided' }), { status: 400 });
  }

  try {
    // Make sure db and studentsTable are correctly imported
    const { db } = await import('@/utils/index');
    const { studentsTable } = await import('@/utils/schema');

    // Delete the student from the database
    const result = await db.delete(studentsTable).where(eq(studentsTable.id, studentId));

    // Check if the deletion was successful
    if (result) {
      return NextResponse.json({ message: 'Student deleted successfully' });
    } else {
      return new Response(JSON.stringify({ error: 'Failed to delete student' }), { status: 500 });
    }
  } catch (error) {
    console.error('Error deleting student:', error);
    return new Response(JSON.stringify({ error: 'Internal server error while deleting student' }), { status: 500 });
  }
}