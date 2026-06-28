import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { classroom_id, name, age, marks_10th, marks_12th } = await request.json();

    if (!classroom_id || !name) {
      return NextResponse.json({ error: 'Classroom ID and Student Name are required' }, { status: 400 });
    }

    return NextResponse.json({
      error: 'This sample app uses browser local storage. Add students from the Classroom page.',
      sample_only: true,
    }, { status: 400 });
  } catch (error) {
    console.error('Error adding student:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
