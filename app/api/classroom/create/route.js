import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { name } = await request.json();
    if (!name || name.trim() === '') {
      return NextResponse.json({ error: 'Classroom name is required' }, { status: 400 });
    }

    return NextResponse.json({
      error: 'This sample app uses browser local storage. Create classrooms from the Teacher page.',
      sample_only: true,
    }, { status: 400 });
  } catch (error) {
    console.error('Error creating classroom:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
