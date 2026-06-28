import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const classroom_id = searchParams.get('classroom_id');

    if (!classroom_id) {
      return NextResponse.json({ error: 'Classroom ID is required' }, { status: 400 });
    }

    return NextResponse.json({
      students: [],
      sample_only: true,
    });
  } catch (error) {
    console.error('Error fetching students:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
