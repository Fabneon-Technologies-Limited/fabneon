export function useSiteData() {
  const { data, pending, refresh } = useFetch<any>('/api/public/bootstrap', {
    key: 'fabneon-bootstrap',
  })

  const settings = computed(() => data.value?.settings || {})
  const content = computed(() => data.value?.content || {})
  const pageMeta = computed(() => data.value?.pageMeta || {})
  const products = computed(() => data.value?.products || [])
  const reviews = computed(() => data.value?.reviews || [])
  const softwareServices = computed(() => data.value?.softwareServices || [])
  const aiSolutions = computed(() => data.value?.aiSolutions || [])
  const industries = computed(() => data.value?.industries || [])
  const caseStudies = computed(() => data.value?.caseStudies || [])
  const portfolio = computed(() => data.value?.portfolio || [])
  const blogs = computed(() => data.value?.blogs || [])
  const team = computed(() => data.value?.team || [])
  const partners = computed(() => data.value?.partners || [])
  const faqs = computed(() => data.value?.faqs || [])
  const careers = computed(() => data.value?.careers || [])

  const cleanPhone = computed(() => (settings.value.contact_phone || '+8801569149839').replace(/[^+\d]/g, ''))
  const whatsappUrl = computed(() => {
    const num = (settings.value.whatsapp_number || '8801569149839').replace(/\D/g, '')
    return `https://wa.me/${num}?text=${encodeURIComponent('Hello Fabneon Engineering Team! I would like to discuss a software or AI project.')}`
  })

  return {
    data,
    pending,
    refresh,
    settings,
    content,
    pageMeta,
    products,
    reviews,
    softwareServices,
    aiSolutions,
    industries,
    caseStudies,
    portfolio,
    blogs,
    team,
    partners,
    faqs,
    careers,
    cleanPhone,
    whatsappUrl,
  }
}
