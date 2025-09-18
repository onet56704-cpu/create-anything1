import sql from "@/app/api/utils/sql";

export async function GET() {
  try {
    const donations = await sql`
      SELECT 
        d.id,
        d.donor_name,
        d.amount,
        d.project_id,
        d.is_recurring,
        d.payment_status,
        d.created_at,
        p.title as project_title
      FROM donations d
      LEFT JOIN projects p ON d.project_id = p.id
      ORDER BY d.created_at DESC
    `;

    return Response.json({ donations });
  } catch (error) {
    console.error('Error fetching donations:', error);
    return Response.json({ error: 'Failed to fetch donations' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { donor_name, donor_email, amount, project_id, is_recurring } = await request.json();

    if (!amount || amount <= 0) {
      return Response.json({ error: 'Invalid donation amount' }, { status: 400 });
    }

    const [donation] = await sql`
      INSERT INTO donations (donor_name, donor_email, amount, project_id, is_recurring, payment_status)
      VALUES (${donor_name}, ${donor_email}, ${amount}, ${project_id || null}, ${is_recurring || false}, 'completed')
      RETURNING *
    `;

    // Update project raised amount if project_id is provided
    if (project_id) {
      await sql`
        UPDATE projects 
        SET raised_amount = raised_amount + ${amount}
        WHERE id = ${project_id}
      `;
    }

    return Response.json({ donation });
  } catch (error) {
    console.error('Error creating donation:', error);
    return Response.json({ error: 'Failed to process donation' }, { status: 500 });
  }
}