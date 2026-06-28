import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { code } = await request.json();
    if (!code) {
      return NextResponse.json({ error: 'Join code is required' }, { status: 400 });
    }

    return NextResponse.json({
      error: 'This sample app uses browser local storage. Join classrooms from the Student page.',
      sample_only: true,
    }, { status: 400 });
  } catch (error) {
    console.error('Error joining classroom:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
