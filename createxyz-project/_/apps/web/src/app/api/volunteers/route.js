import sql from "@/app/api/utils/sql";

export async function GET() {
  try {
    const volunteers = await sql`
      SELECT 
        id,
        full_name,
        email,
        phone,
        skills,
        availability,
        motivation,
        status,
        created_at
      FROM volunteers 
      ORDER BY created_at DESC
    `;

    return Response.json({ volunteers });
  } catch (error) {
    console.error('Error fetching volunteers:', error);
    return Response.json({ error: 'Failed to fetch volunteers' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { full_name, email, phone, skills, availability, motivation } = await request.json();

    if (!full_name || !email) {
      return Response.json({ error: 'Name and email are required' }, { status: 400 });
    }

    const [volunteer] = await sql`
      INSERT INTO volunteers (full_name, email, phone, skills, availability, motivation)
      VALUES (${full_name}, ${email}, ${phone}, ${skills}, ${availability}, ${motivation})
      RETURNING *
    `;

    return Response.json({ volunteer });
  } catch (error) {
    console.error('Error creating volunteer registration:', error);
    return Response.json({ error: 'Failed to register volunteer' }, { status: 500 });
  }
}