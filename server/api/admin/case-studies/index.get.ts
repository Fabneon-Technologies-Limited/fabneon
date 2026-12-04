export default defineEventHandler(async (event) => {
  requirePermission(event, 'case_studies.read')
  const studies = await dbQuery<any[]>('SELECT * FROM case_studies ORDER BY sort_order ASC, id DESC')
  return {
    studies: studies.map((c: any) => ({
      ...c,
      highlights: safeJsonParse<string[]>(c.highlights, []),
      key_stats: safeJsonParse<any[]>(c.key_stats, []),
      gov_verification: safeJsonParse<any>(c.gov_verification, null),
      problem: safeJsonParse<any>(c.problem, {}),
      solution: safeJsonParse<any>(c.solution, {}),
      architecture: safeJsonParse<any>(c.architecture, {}),
      testimonial: safeJsonParse<any>(c.testimonial, null),
    })),
  }
})
