import sql from "@/app/api/utils/sql";

export async function GET() {
  try {
    const projects = await sql`
      SELECT 
        id,
        title,
        description,
        summary,
        image_url,
        goal_amount,
        raised_amount,
        people_helped,
        status,
        created_at
      FROM projects 
      WHERE status = 'active'
      ORDER BY created_at DESC
    `;

    return Response.json({ projects });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return Response.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { title, description, summary, image_url, goal_amount } = await request.json();

    if (!title || !description || !goal_amount) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const [project] = await sql`
      INSERT INTO projects (title, description, summary, image_url, goal_amount)
      VALUES (${title}, ${description}, ${summary}, ${image_url}, ${goal_amount})
      RETURNING *
    `;

    return Response.json({ project });
  } catch (error) {
    console.error('Error creating project:', error);
    return Response.json({ error: 'Failed to create project' }, { status: 500 });
  }
}