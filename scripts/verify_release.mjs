import assert from 'node:assert/strict'
import net from 'node:net'
import { spawn } from 'node:child_process'
import mysql from 'mysql2/promise'
import bcrypt from 'bcryptjs'

const DB_HOST = process.env.DB_HOST || '127.0.0.1'
const DB_PORT = Number(process.env.DB_PORT || 3306)
const DB_USER = process.env.DB_USER || 'root'
const DB_PASSWORD = process.env.DB_PASSWORD || ''
const DB_NAME = process.env.DB_NAME || 'fabneon_db'

function parseSitemapUrls(xml) {
  const matches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  return matches.map((m) => m[1]).sort()
}

async function waitForServer(baseUrl, timeoutMs = 15000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${baseUrl}/robots.txt`)
      if (res.ok) return
    } catch {}
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error(`Server at ${baseUrl} did not become ready within ${timeoutMs}ms`)
}

async function startNitro(port, envOverrides = {}) {
  const child = spawn(process.execPath, ['.output/server/index.mjs'], {
    env: {
      ...process.env,
      PORT: String(port),
      NITRO_PORT: String(port),
      HOST: '127.0.0.1',
      NITRO_HOST: '127.0.0.1',
      ...envOverrides,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  const baseUrl = `http://127.0.0.1:${port}`
  await waitForServer(baseUrl)
  return {
    baseUrl,
    stop: () =>
      new Promise((resolve) => {
        child.once('exit', () => resolve())
        child.kill('SIGTERM')
        setTimeout(() => {
          child.kill('SIGKILL')
          resolve()
        }, 2000)
      }),
  }
}

function createTcpProxy(targetHost, targetPort) {
  const sockets = new Set()
  let accepting = true
  const server = net.createServer((client) => {
    if (!accepting) {
      client.destroy()
      return
    }
    const upstream = net.connect(targetPort, targetHost)
    sockets.add(client)
    sockets.add(upstream)
    client.pipe(upstream)
    upstream.pipe(client)
    const cleanup = () => {
      sockets.delete(client)
      sockets.delete(upstream)
      client.destroy()
      upstream.destroy()
    }
    client.on('error', cleanup)
    upstream.on('error', cleanup)
    client.on('close', cleanup)
    upstream.on('close', cleanup)
  })
  return {
    listen: () =>
      new Promise((resolve) => {
        server.listen(0, '127.0.0.1', () => {
          const addr = server.address()
          resolve(addr.port)
        })
      }),
    cutOff: () => {
      accepting = false
      for (const s of sockets) s.destroy()
      sockets.clear()
    },
    close: () =>
      new Promise((resolve) => {
        accepting = false
        for (const s of sockets) s.destroy()
        sockets.clear()
        server.close(() => resolve())
      }),
  }
}

async function run() {
  console.log('1) Sitemap Matrix — Healthy DB')
  {
    const srv = await startNitro(3211)
    try {
      const srcRes = await fetch(`${srv.baseUrl}/api/__sitemap__/urls`)
      assert.equal(srcRes.status, 200, 'Healthy DB: /api/__sitemap__/urls should return 200')
      const xmlRes = await fetch(`${srv.baseUrl}/sitemap.xml`)
      assert.equal(xmlRes.status, 200, 'Healthy DB: /sitemap.xml should return 200')
      const urls = parseSitemapUrls(await xmlRes.text())
      assert.ok(urls.length >= 28, `Healthy DB: expected >= 28 URLs, got ${urls.length}`)
      assert.ok(urls.some((u) => u.includes('/products/')), 'Healthy DB: must include /products/')
      assert.ok(urls.some((u) => u.includes('/case-studies/')), 'Healthy DB: must include /case-studies/')
      assert.ok(urls.some((u) => u.includes('/blog/')), 'Healthy DB: must include /blog/')
      console.log(`   PASS: /sitemap.xml 200 with ${urls.length} URLs`)
    } finally {
      await srv.stop()
    }
  }

  console.log('2) Sitemap Matrix — DB Port Unreachable (Cold)')
  {
    const srv = await startNitro(3212, { DB_PORT: '59999' })
    try {
      const srcRes = await fetch(`${srv.baseUrl}/api/__sitemap__/urls`)
      assert.equal(srcRes.status, 503, 'Unreachable DB: /api/__sitemap__/urls should return 503')
      const xmlRes = await fetch(`${srv.baseUrl}/sitemap.xml`)
      assert.equal(xmlRes.status, 503, 'Unreachable DB: /sitemap.xml should return 503')
      console.log('   PASS: /api/__sitemap__/urls=503, /sitemap.xml=503')
    } finally {
      await srv.stop()
    }
  }

  console.log('3) Sitemap Matrix — DB Reachable, Application Tables Unavailable (Cold)')
  {
    const srv = await startNitro(3213, { DB_NAME: 'information_schema' })
    try {
      const srcRes = await fetch(`${srv.baseUrl}/api/__sitemap__/urls`)
      assert.equal(srcRes.status, 503, 'Missing tables: /api/__sitemap__/urls should return 503')
      const xmlRes = await fetch(`${srv.baseUrl}/sitemap.xml`)
      assert.equal(xmlRes.status, 503, 'Missing tables: /sitemap.xml must return 503 (not partial 200)')
      console.log('   PASS: /api/__sitemap__/urls=503, /sitemap.xml=503')
    } finally {
      await srv.stop()
    }
  }

  console.log('4) Sitemap Warm-Cache Outage — Exact URL Set Preservation')
  {
    const proxy = createTcpProxy(DB_HOST, DB_PORT)
    const proxyPort = await proxy.listen()
    const srv = await startNitro(3214, { DB_HOST: '127.0.0.1', DB_PORT: String(proxyPort) })
    try {
      const warmRes = await fetch(`${srv.baseUrl}/sitemap.xml`)
      assert.equal(warmRes.status, 200, 'Warm-up /sitemap.xml must return 200')
      const beforeUrls = parseSitemapUrls(await warmRes.text())
      assert.ok(beforeUrls.length >= 28, `Warm-up expected >= 28 URLs, got ${beforeUrls.length}`)

      // Cut off DB connections on the same warm Nitro process
      proxy.cutOff()

      const outageRes = await fetch(`${srv.baseUrl}/sitemap.xml`)
      assert.equal(outageRes.status, 200, 'Warm-cache outage /sitemap.xml should serve cached 200')
      assert.equal(outageRes.headers.get('x-sitemap-cache'), 'fallback-outage', 'Expected X-Sitemap-Cache: fallback-outage header')
      const duringUrls = parseSitemapUrls(await outageRes.text())
      assert.deepEqual(duringUrls, beforeUrls, 'Warm-cache outage must preserve the exact full URL set')
      console.log(`   PASS: warm-cache outage preserved all ${duringUrls.length} URLs identically`)
    } finally {
      await srv.stop()
      await proxy.close()
    }
  }

  console.log('5) Reviews Full Path (CMS API + DB + Public Pages) & Regression Checks')
  {
    const db = await mysql.createConnection({
      host: DB_HOST,
      port: DB_PORT,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
    })

    const srv = await startNitro(3215)
    let tempUserId = null
    let tempTestimonialId = null
    const markerContent = `ReleaseTestUnratedQuote_${Date.now()}`

    try {
      // Create temporary superadmin in `admins` for CMS API verification
      const tempEmail = `release-test-${Date.now()}@fabneon.local`
      const tempUser = `reltest_${Date.now()}`
      const tempPass = 'ReleaseTest#2026!'
      const hash = await bcrypt.hash(tempPass, 10)
      const [roleRows] = await db.execute('SELECT id FROM roles ORDER BY id ASC LIMIT 1')
      const roleId = roleRows[0]?.id || 1
      const [uRes] = await db.execute(
        'INSERT INTO admins (username, email, password_hash, name, role_id) VALUES (?, ?, ?, ?, ?)',
        [tempUser, tempEmail, hash, 'Release Tester', roleId]
      )
      tempUserId = uRes.insertId

      const loginRes = await fetch(`${srv.baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: tempEmail, password: tempPass }),
      })
      assert.equal(loginRes.status, 200, 'Admin login should succeed')
      const setCookie = loginRes.headers.get('set-cookie')
      assert.ok(setCookie, 'Login should issue auth cookie')
      const cookieHeader = setCookie.split(';')[0]

      const [prodRows] = await db.execute('SELECT id FROM products WHERE is_active = TRUE LIMIT 1')
      const productId = prodRows[0]?.id || null

      // Reject invalid out-of-range rating
      const badRes = await fetch(`${srv.baseUrl}/api/admin/testimonials`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
        body: JSON.stringify({
          product_id: productId,
          client_name: 'Invalid Rating User',
          title: 'Invalid',
          content: 'Should fail validation',
          rating: 6,
        }),
      })
      assert.equal(badRes.status, 400, 'Rating > 5 must be rejected with 400')

      // Create unrated testimonial (rating omitted) -> must stay NULL, NOT default to 5
      const createRes = await fetch(`${srv.baseUrl}/api/admin/testimonials`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
        body: JSON.stringify({
          product_id: productId,
          client_name: 'Unrated Client',
          client_designation: 'Director',
          company_name: 'Test Corp',
          title: 'Unrated Testimonial',
          content: markerContent,
          is_featured: true,
          sort_order: -100,
        }),
      })
      assert.equal(createRes.status, 200, 'Creating unrated testimonial should succeed')
      const created = await createRes.json()
      tempTestimonialId = created.id

      const [check1] = await db.execute('SELECT rating FROM testimonials WHERE id = ?', [tempTestimonialId])
      assert.equal(check1[0].rating, null, 'DB rating after unrated POST must be NULL, not 5')

      // Update to 4 stars, then back to null -> must preserve null, not default to 5
      const put4 = await fetch(`${srv.baseUrl}/api/admin/testimonials/${tempTestimonialId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
        body: JSON.stringify({
          product_id: productId,
          client_name: 'Unrated Client',
          title: 'Rated 4',
          content: markerContent,
          rating: 4,
          verified_purchase: true,
          is_featured: true,
          sort_order: -100,
        }),
      })
      assert.equal(put4.status, 200)
      const [check2] = await db.execute('SELECT rating FROM testimonials WHERE id = ?', [tempTestimonialId])
      assert.equal(check2[0].rating, 4)

      const putNull = await fetch(`${srv.baseUrl}/api/admin/testimonials/${tempTestimonialId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Cookie: cookieHeader },
        body: JSON.stringify({
          product_id: productId,
          client_name: 'Unrated Client',
          title: 'Unrated Testimonial',
          content: markerContent,
          rating: null,
          verified_purchase: true,
          is_featured: true,
          sort_order: -100,
        }),
      })
      assert.equal(putNull.status, 200)
      const [check3] = await db.execute('SELECT rating FROM testimonials WHERE id = ?', [tempTestimonialId])
      assert.equal(check3[0].rating, null, 'DB rating after unrated PUT must be NULL, not 5')

      // Verify public homepage & /products render the unrated testimonial WITHOUT 5 stars
      for (const route of ['/', '/products']) {
        const pageRes = await fetch(`${srv.baseUrl}${route}`)
        assert.equal(pageRes.status, 200)
        const html = await pageRes.text()
        const idx = html.indexOf(markerContent)
        assert.ok(idx !== -1, `${route} should render the unrated testimonial`)
        const cardWindow = html.slice(Math.max(0, idx - 450), idx + 50)
        assert.ok(!cardWindow.includes('★★★★★'), `${route} must NOT render 5 stars for an unrated testimonial`)
      }
      console.log('   PASS: CMS create/update & public pages preserve unrated testimonials without 5-star defaults')

      // Redirect regression checks (all 6 /case-study/* slugs)
      for (const slug of ['gkiti', 'repairsoft', 'fabpharma', 'centraio', 'madrasah', 'itrust']) {
        const r = await fetch(`${srv.baseUrl}/case-study/${slug}`, { redirect: 'manual' })
        assert.equal(r.status, 301, `/case-study/${slug} must return 301`)
        const loc = r.headers.get('location') || ''
        assert.ok(loc.endsWith(`/case-studies/${slug}`), `/case-study/${slug} must redirect to /case-studies/${slug}, got ${loc}`)
        const dest = await fetch(`${srv.baseUrl}/case-studies/${slug}`)
        assert.equal(dest.status, 200, `/case-studies/${slug} must return 200`)
        const destHtml = await dest.text()
        assert.ok(destHtml.includes(`rel="canonical" href="https://fabneon.com/case-studies/${slug}"`), `Canonical mismatch on /case-studies/${slug}`)
      }
      console.log('   PASS: All 6 /case-study/* redirects & canonicals verified')

      // Proposal regression check (if any proposal exists)
      const [propRows] = await db.execute('SELECT slug FROM proposals LIMIT 1')
      if (propRows.length > 0) {
        const pRes = await fetch(`${srv.baseUrl}/proposals/${propRows[0].slug}`)
        assert.equal(pRes.status, 200, `Proposal /proposals/${propRows[0].slug} must return 200`)
        console.log(`   PASS: Proposal /proposals/${propRows[0].slug} returned 200`)
      }
    } finally {
      if (tempTestimonialId) await db.execute('DELETE FROM testimonials WHERE id = ?', [tempTestimonialId]).catch(() => {})
      if (tempUserId) await db.execute('DELETE FROM admins WHERE id = ?', [tempUserId]).catch(() => {})
      await db.end()
      await srv.stop()
    }
  }

  console.log('\nALL RELEASE CHECKS PASSED.')
}

run().catch((err) => {
  console.error('\nRELEASE CHECK FAILED:', err)
  process.exit(1)
})
