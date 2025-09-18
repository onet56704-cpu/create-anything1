import sql from "@/app/api/utils/sql";

export async function GET(request, { params }) {
  try {
    const { id } = params;
    
    const [project] = await sql`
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
      WHERE id = ${id}
    `;

    if (!project) {
      return Response.json({ error: 'Project not found' }, { status: 404 });
    }

    return Response.json({ project });
  } catch (error) {
    console.error('Error fetching project:', error);
    return Response.json({ error: 'Failed to fetch project' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const updates = await request.json();

    const allowedFields = ['title', 'description', 'summary', 'image_url', 'goal_amount', 'raised_amount', 'people_helped', 'status'];
    const setClause = [];
    const values = [];
    let paramCount = 1;

    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key) && value !== undefined) {
        setClause.push(`${key} = $${paramCount}`);
        values.push(value);
        paramCount++;
      }
    }

    if (setClause.length === 0) {
      return Response.json({ error: 'No valid fields to update' }, { status: 400 });
    }

    setClause.push(`updated_at = $${paramCount}`);
    values.push(new Date());
    values.push(id);

    const query = `
      UPDATE projects 
      SET ${setClause.join(', ')}
      WHERE id = $${paramCount + 1}
      RETURNING *
    `;

    const [project] = await sql(query, values);

    if (!project) {
      return Response.json({ error: 'Project not found' }, { status: 404 });
    }

    return Response.json({ project });
  } catch (error) {
    console.error('Error updating project:', error);
    return Response.json({ error: 'Failed to update project' }, { status: 500 });
  }
}