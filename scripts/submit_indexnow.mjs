// scripts/submit_indexnow.mjs
// Fetches canonical URLs directly from the validated live sitemap.xml and submits them to IndexNow.

const INDEXNOW_KEY = 'f5e831b46bc0a1a21f449847b90842bb'
const HOST = 'fabneon.com'
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`

const sitemapArg = process.argv.find((a) => a.startsWith('--sitemap='))
const SITEMAP_URL = sitemapArg ? sitemapArg.replace('--sitemap=', '') : `https://${HOST}/sitemap.xml`

async function submitIndexNow() {
  console.log(`Fetching canonical URLs from ${SITEMAP_URL}...`)
  const smRes = await fetch(SITEMAP_URL)
  if (!smRes.ok) {
    throw new Error(`Failed to fetch sitemap (${smRes.status} ${smRes.statusText})`)
  }
  const xml = await smRes.text()
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((m) => m[1].trim())
    .filter((u) => u.startsWith(`https://${HOST}/`))

  if (!urls.length) {
    throw new Error('No valid canonical URLs found in sitemap.xml; aborting IndexNow submission.')
  }

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  }

  const endpoint = 'https://api.indexnow.org/indexnow'
  console.log(`Pinging IndexNow (${endpoint}) with ${urls.length} validated sitemap URLs...`)
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  })

  console.log(`Response status from ${endpoint}: ${response.status} ${response.statusText}`)
  if (response.status === 200 || response.status === 202) {
    console.log(`✓ Successfully notified ${endpoint} for ${urls.length} canonical URLs!`)
  } else {
    const text = await response.text()
    console.log(`Response body: ${text}`)
    process.exitCode = 1
  }
}

submitIndexNow().catch((err) => {
  console.error('IndexNow submission failed:', err)
  process.exit(1)
})
