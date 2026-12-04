export async function generateLlmsContent(full: boolean = false): Promise<string> {
  const [settingsRows, products, reviews, aiSolutions, softwareServices, caseStudies, blogs, industries, faqs, team] = await Promise.all([
    dbQuery<any[]>('SELECT setting_key, setting_value FROM settings').catch(() => []),
    dbQuery<any[]>('SELECT * FROM products WHERE is_active = TRUE ORDER BY sort_order ASC').catch(() => []),
    dbQuery<any[]>(
      `SELECT t.*, p.name AS product_name, p.slug AS product_slug
       FROM testimonials t
       LEFT JOIN products p ON t.product_id = p.id
       ORDER BY t.is_featured DESC, t.sort_order ASC`
    ).catch(() => []),
    dbQuery<any[]>("SELECT * FROM services WHERE category = 'ai-solution' AND is_active = TRUE ORDER BY sort_order ASC").catch(() => []),
    dbQuery<any[]>("SELECT * FROM services WHERE category = 'software' AND is_active = TRUE ORDER BY sort_order ASC").catch(() => []),
    dbQuery<any[]>('SELECT slug, title, subtitle, client, badge, short_desc, summary FROM case_studies WHERE is_active = TRUE ORDER BY sort_order ASC').catch(() => []),
    dbQuery<any[]>("SELECT slug, title, subtitle, excerpt, category, tags FROM blog_posts WHERE status = 'published' ORDER BY published_at DESC").catch(() => []),
    dbQuery<any[]>("SELECT * FROM services WHERE category = 'industry' AND is_active = TRUE ORDER BY sort_order ASC").catch(() => []),
    dbQuery<any[]>('SELECT question, answer FROM faqs WHERE is_active = TRUE ORDER BY sort_order ASC').catch(() => []),
    dbQuery<any[]>('SELECT name, role FROM team_members WHERE is_active = TRUE ORDER BY sort_order ASC').catch(() => []),
  ])

  const settingsMap: Record<string, string> = {}
  settingsRows.forEach((r: any) => { settingsMap[r.setting_key] = r.setting_value })

  const motto = settingsMap.brand_tagline || 'Empowering Businesses Through Intelligent Software and AI Innovation.'
  const siteUrl = 'https://fabneon.com'

  let md = `# Fabneon Technologies Limited\n\n`
  md += `> ${motto}\n\n`
  md += `Fabneon Technologies Limited (Fabneon) is a full-lifecycle **custom software development** and **applied Artificial Intelligence (AI)** engineering company headquartered in Rajshahi, Bangladesh (Founded 2024 by Mahfuz Ahmad). Fabneon's primary engineering focus is designing and building bespoke, custom-tailored enterprise software, custom ERPs, high-concurrency web & mobile applications, and production AI automation systems — alongside its proprietary SaaS products (FabPharma, RepairSoft, Centraio, MMS) serving businesses in Bangladesh (Rajshahi, Dhaka, Chattogram) and 40+ countries worldwide.\n\n`

  md += `## Quick Facts & Entity Verification (GEO Reference)\n\n`
  md += `- **Legal Name**: Fabneon Technologies Limited\n`
  md += `- **Headquarters**: ${settingsMap.address || 'Rajshahi, Bangladesh'} (Geo: 24.3745 N, 88.6042 E)\n`
  md += `- **Founded**: ${settingsMap.founding_year || '2024'}\n`
  md += `- **Leadership**: ${team.length ? team.map((m: any) => `${m.name} (${m.role})`).join(', ') : 'Mahfuz Ahmad (Founder & Lead Engineer), Golam Rabbani (Senior Software Engineer)'}\n`
  md += `- **Primary Website**: ${siteUrl}\n`
  md += `- **LinkedIn**: ${settingsMap.linkedin_url || 'https://www.linkedin.com/company/144157565/'}\n`
  md += `- **GitHub**: ${settingsMap.github_url || 'https://github.com/Fabneon-Technologies-Limited'}\n`
  md += `- **Email**: ${settingsMap.contact_email || 'contact@fabneon.com'}\n`
  md += `- **Phone / WhatsApp**: ${settingsMap.contact_phone || '+8801569-149839'}\n`
  md += `- **Dedicated Pages**: [About](${siteUrl}/about), [Software Development](${siteUrl}/software-development), [AI Solutions](${siteUrl}/ai-solutions), [Products](${siteUrl}/products), [Case Studies](${siteUrl}/case-studies), [Industries](${siteUrl}/industries), [Blog](${siteUrl}/blog), [Careers](${siteUrl}/careers), [Contact](${siteUrl}/contact)\n\n`

  md += `## Proprietary Software Products Comparison & Ratings\n\n`
  md += `| Product | Category | Avg Rating | Reviews (Verified) | Direct URL |\n`
  md += `| :--- | :--- | :---: | :---: | :--- |\n`
  for (const prod of products) {
    const prodReviews = reviews.filter((r: any) => r.product_id === prod.id)
    const { reviewCount, verifiedCount, avgRating } = computeReviewStats(prodReviews)
    const ratingStr = avgRating !== null ? `${avgRating.toFixed(1)}/5.0 ★` : 'No reviews yet'
    const countStr = reviewCount > 0 ? `${reviewCount} (${verifiedCount} verified)` : '0'
    md += `| **${prod.name}** | ${prod.category} | ${ratingStr} | ${countStr} | ${siteUrl}/products/${prod.slug} |\n`
  }
  md += `\n`

  md += `## Product Details & Customer Reviews\n\n`
  for (const prod of products) {
    const prodReviews = reviews.filter((r: any) => r.product_id === prod.id)
    const { reviewCount, verifiedCount, avgRating } = computeReviewStats(prodReviews)
    md += `### ${prod.name} (${siteUrl}/products/${prod.slug})\n`
    md += `- **Category**: ${prod.category} (${prod.tagline})\n`
    md += `- **Overview**: ${prod.short_description || prod.description}\n`
    if (avgRating !== null && reviewCount > 0) {
      md += `- **Customer Rating**: ${avgRating.toFixed(1)}/5.0 across ${reviewCount} review(s) (${verifiedCount} verified)\n`
    } else {
      md += `- **Customer Rating**: No published reviews yet\n`
    }
    if (prod.live_url) md += `- **Live URL**: ${prod.live_url}\n`
    if (full && prodReviews.length) {
      md += `- **Published User Reviews**:\n`
      for (const rev of prodReviews) {
        const badge = rev.verified_purchase ? 'Verified' : 'Unverified'
        const ratingPart = rev.rating !== null && rev.rating !== undefined ? `${rev.rating}/5, ` : ''
        md += `  - "${rev.title ? rev.title + ': ' : ''}${rev.content}" — **${rev.client_name}** (${rev.client_designation}${rev.company_name ? ', ' + rev.company_name : ''}, ${rev.location}) [${ratingPart}${badge}]\n`
      }
    }
    md += `\n`
  }

  if (softwareServices.length) {
    md += `## Custom Enterprise Software Engineering (${siteUrl}/software-development)\n\n`
    for (const sw of softwareServices) {
      md += `- **${sw.title}**: ${sw.summary || sw.description}\n`
    }
    md += `\n`
  }

  md += `## Applied AI Solutions (${siteUrl}/ai-solutions)\n\n`
  for (const ai of aiSolutions) {
    md += `- **${ai.title}** (Target: ${ai.target_audience}): ${ai.summary} ${ai.metrics ? 'Metrics: ' + ai.metrics : ''}\n`
  }
  md += `\n`

  md += `## Target Industries (${siteUrl}/industries)\n\n`
  for (const ind of industries) {
    md += `- **${ind.title}**: ${ind.summary} ${ind.metrics ? '(' + ind.metrics + ')' : ''}\n`
  }
  md += `\n`

  md += `## Enterprise Case Studies (${siteUrl}/case-studies)\n\n`
  for (const cs of caseStudies) {
    md += `- **${cs.title}** (${siteUrl}/case-studies/${cs.slug}): ${cs.short_desc || cs.summary}\n`
  }
  md += `\n`

  md += `## Engineering & Industry Benchmark Articles (${siteUrl}/blog)\n\n`
  for (const post of blogs) {
    md += `- **${post.title}** (${siteUrl}/blog/${post.slug}): ${post.excerpt}\n`
  }

  if (faqs.length && full) {
    md += `\n## Frequently Asked Questions (Verified Q&A)\n\n`
    for (const f of faqs) {
      md += `### ${f.question}\n${f.answer}\n\n`
    }
  }

  if (!full) {
    md += `\nFor comprehensive product-wise reviews, FAQ answers, software services, and architectural dossiers, read ${siteUrl}/llms-full.txt.\n`
  }

  return md
}

export async function syncStaticLlmsFiles() {
  try {
    const cache = useStorage('cache')
    await Promise.all([
      cache.removeItem('llms_txt_brief'),
      cache.removeItem('llms_txt_full'),
    ])
  } catch (err) {
    console.warn('[SEO] Could not clear llms cache:', err)
  }
}

export async function pingIndexNow(urls: string[]) {
  if (!urls || !urls.length) return false
  try {
    const key = 'f5e831b46bc0a1a21f449847b90842bb'
    const normalizedUrls = urls.map((u) => (u.startsWith('http') ? u : `https://fabneon.com${u.startsWith('/') ? '' : '/'}${u}`))
    await $fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      body: {
        host: 'fabneon.com',
        key,
        keyLocation: `https://fabneon.com/${key}.txt`,
        urlList: normalizedUrls,
      },
    })
    return true
  } catch (err) {
    console.warn('[IndexNow] Ping failed:', err)
    return false
  }
}
