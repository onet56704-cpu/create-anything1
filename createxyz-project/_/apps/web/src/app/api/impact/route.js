import sql from "@/app/api/utils/sql";

export async function GET() {
  try {
    const metrics = await sql`
      SELECT 
        metric_name,
        metric_value,
        metric_type,
        updated_at
      FROM impact_metrics 
      ORDER BY metric_name
    `;

    // Also get real-time calculated metrics
    const [totalDonations] = await sql`
      SELECT COALESCE(SUM(amount), 0) as total_raised
      FROM donations 
      WHERE payment_status = 'completed'
    `;

    const [totalProjects] = await sql`
      SELECT COUNT(*) as total_projects
      FROM projects
    `;

    const [totalPeopleHelped] = await sql`
      SELECT COALESCE(SUM(people_helped), 0) as total_people
      FROM projects
    `;

    const [activeVolunteers] = await sql`
      SELECT COUNT(*) as active_volunteers
      FROM volunteers
      WHERE status = 'approved'
    `;

    const realTimeMetrics = {
      'Total Raised': totalDonations.total_raised,
      'Projects Completed': totalProjects.total_projects,
      'People Helped': totalPeopleHelped.total_people,
      'Active Volunteers': activeVolunteers.active_volunteers
    };

    return Response.json({ 
      metrics: metrics,
      realTimeMetrics: realTimeMetrics
    });
  } catch (error) {
    console.error('Error fetching impact metrics:', error);
    return Response.json({ error: 'Failed to fetch impact metrics' }, { status: 500 });
  }
}