export default defineEventHandler(async (event) => {
  requirePermission(event, 'careers.read')
  const jobs = await dbQuery<any[]>('SELECT * FROM careers ORDER BY sort_order ASC, id DESC')
  const apps = await dbQuery<any[]>(
    `SELECT ja.*, c.title AS job_title
     FROM job_applications ja
     LEFT JOIN careers c ON ja.career_id = c.id
     ORDER BY ja.created_at DESC`
  )
  return {
    jobs: jobs.map((j: any) => ({ ...j, requirements: safeJsonParse<string[]>(j.requirements, []) })),
    applications: apps,
  }
})
