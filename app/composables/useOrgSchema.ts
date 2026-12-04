export function buildBreadcrumbNode(items: { name: string; path: string }[], baseUrl = 'https://fabneon.com') {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path.startsWith('http') ? item.path : `${baseUrl}${item.path === '/' ? '/' : item.path}`,
    })),
  }
}

export function buildCorporationRef(baseUrl = 'https://fabneon.com') {
  return {
    '@type': ['Organization', 'Corporation', 'LocalBusiness', 'ProfessionalService'],
    '@id': `${baseUrl}/#corporation`,
    name: 'Fabneon Technologies Limited',
    url: baseUrl,
  }
}

export function buildProductSchemaNode(prod: any, baseUrl = 'https://fabneon.com') {
  const reviews = (prod.reviews || [])
    .filter((r: any) => {
      const n = r.rating === null || r.rating === undefined || r.rating === '' ? NaN : Number(r.rating)
      return !Number.isNaN(n) && n >= 1 && n <= 5
    })
    .map((r: any) => {
      const rev: Record<string, any> = {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: r.client_name,
        },
        name: r.title || `${prod.name} Review`,
        reviewBody: r.content,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: String(Number(r.rating)),
          bestRating: '5',
          worstRating: '1',
        },
      }
      if (r.created_at) {
        const d = new Date(r.created_at)
        if (!Number.isNaN(d.getTime())) {
          rev.datePublished = d.toISOString().split('T')[0]
        }
      }
      return rev
    })

  const node: Record<string, any> = {
    '@type': 'SoftwareApplication',
    '@id': `${baseUrl}/products/${prod.slug}#software`,
    name: prod.name,
    applicationCategory: prod.category || 'BusinessApplication',
    operatingSystem: 'Web, Cloud, iOS, Android',
    url: prod.live_url || `${baseUrl}/products/${prod.slug}`,
    image: prod.image_path ? `${baseUrl}${prod.image_path}` : `${baseUrl}/og-image.png`,
    description: prod.description || prod.short_description,
    author: { '@id': `${baseUrl}/#corporation` },
    publisher: { '@id': `${baseUrl}/#corporation` },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BDT',
      availability: 'https://schema.org/InStock',
      url: `${baseUrl}/contact`,
    },
  }

  if (reviews.length > 0 && prod.avgRating !== null && prod.avgRating !== undefined) {
    node.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: String(prod.avgRating),
      reviewCount: String(reviews.length),
      bestRating: '5',
      worstRating: '1',
    }
    node.review = reviews
  }

  return node
}

export function buildOrganizationGraph(data: {
  settings: Record<string, string>
  products: any[]
  aiSolutions: any[]
  softwareServices: any[]
  faqs?: any[]
  team?: any[]
}) {
  const baseUrl = 'https://fabneon.com'
  const s = data.settings || {}

  const offerItems = [
    ...(data.aiSolutions || []).map((ai: any) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: ai.title,
        serviceType: ai.target_audience,
        description: ai.summary || ai.description,
      },
    })),
    ...(data.softwareServices || []).map((sw: any) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: sw.title,
        description: sw.summary || sw.description,
      },
    })),
  ]

  const employees = (data.team && data.team.length)
    ? data.team.map((m: any) => ({
        '@type': 'Person',
        name: m.name,
        jobTitle: m.role,
        worksFor: { '@id': `${baseUrl}/#corporation` },
      }))
    : [
        {
          '@type': 'Person',
          '@id': `${baseUrl}/#mahfuz-ahmad`,
          name: 'Mahfuz Ahmad',
          jobTitle: 'Founder & Lead Engineer',
          worksFor: { '@id': `${baseUrl}/#corporation` },
        },
        {
          '@type': 'Person',
          name: 'Golam Rabbani',
          jobTitle: 'Senior Software Engineer',
          worksFor: { '@id': `${baseUrl}/#corporation` },
        },
      ]

  const graph: any[] = [
    {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      url: baseUrl,
      name: s.site_name || 'Fabneon Technologies Limited',
      description: s.seo_description || 'Best Software & Applied AI Engineering Company in Rajshahi & Bangladesh.',
      publisher: { '@id': `${baseUrl}/#corporation` },
      inLanguage: 'en',
    },
    {
      '@type': ['Organization', 'Corporation', 'LocalBusiness', 'ProfessionalService'],
      '@id': `${baseUrl}/#corporation`,
      name: s.site_name || 'Fabneon Technologies Limited',
      alternateName: ['Fabneon', 'Fabneon Technologies', 'Fabneon Tech', 'Fabneon Rajshahi'],
      legalName: s.site_name || 'Fabneon Technologies Limited',
      slogan: s.brand_tagline || 'Empowering Businesses Through Intelligent Software and AI Innovation',
      url: baseUrl,
      logo: {
        '@type': 'ImageObject',
        '@id': `${baseUrl}/#logo`,
        url: `${baseUrl}/fabneon_logo_dark.png`,
        caption: 'Fabneon Technologies Limited Logo',
      },
      image: {
        '@type': 'ImageObject',
        url: `${baseUrl}/og-image.png`,
        width: '1200',
        height: '630',
        caption: 'Fabneon Technologies Limited — Software & AI Company in Rajshahi & Bangladesh',
      },
      description: s.seo_description || 'Fabneon Technologies Limited is a full-lifecycle custom software development and applied AI engineering company in Rajshahi & Bangladesh — building bespoke enterprise ERPs, tailored web & mobile applications, and applied AI systems alongside proprietary SaaS products (FabPharma, RepairSoft).',
      foundingDate: s.founding_year || '2024',
      founder: {
        '@type': 'Person',
        '@id': `${baseUrl}/#mahfuz-ahmad`,
        name: s.founder_name || 'Mahfuz Ahmad',
        jobTitle: 'Founder & Lead Engineer',
        worksFor: { '@id': `${baseUrl}/#corporation` },
      },
      employee: employees,
      knowsAbout: [
        'Custom Software Development',
        'Bespoke Enterprise Software Engineering',
        'Custom ERP & CRM Development',
        'Full-Stack Web & Mobile App Development',
        'Artificial Intelligence Engineering',
        'AI Customer Support Chatbots',
        'Business Process Automation (RPA)',
        'Optical Character Recognition (OCR)',
        'Pharmacy Management Software (FabPharma)',
        'Repair Shop Management Software (RepairSoft)',
        'Cloud SaaS Operating Systems',
      ],
      priceRange: '$$$',
      currenciesAccepted: 'BDT, USD, EUR',
      paymentAccepted: 'Bank Transfer, Credit Card, bKash, Nagad',
      address: {
        '@type': 'PostalAddress',
        streetAddress: s.address || 'Rajshahi & Dhaka',
        addressLocality: 'Rajshahi',
        addressRegion: 'Rajshahi Division',
        postalCode: '6000',
        addressCountry: 'BD',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 24.3745,
        longitude: 88.6042,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
          opens: '09:00',
          closes: '19:00',
        },
      ],
      areaServed: [
        { '@type': 'City', name: 'Rajshahi' },
        { '@type': 'City', name: 'Dhaka' },
        { '@type': 'City', name: 'Chattogram' },
        { '@type': 'City', name: 'Sylhet' },
        { '@type': 'Country', name: 'Bangladesh' },
        { '@type': 'Place', name: 'Worldwide' },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales & technical consultation',
        email: s.contact_email || 'contact@fabneon.com',
        telephone: s.contact_phone || '+8801569-149839',
        availableLanguage: ['English', 'Bengali'],
      },
      sameAs: [
        s.linkedin_url || 'https://www.linkedin.com/company/144157565/',
        s.github_url || 'https://github.com/Fabneon-Technologies-Limited',
        s.twitter_url || '',
      ].filter(Boolean),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Software Development & Applied AI Services',
        itemListElement: offerItems,
      },
    },
    ...(data.products || []).map((p: any) => buildProductSchemaNode(p, baseUrl)),
  ]

  if (data.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: data.faqs.map((f: any) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    })
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}
