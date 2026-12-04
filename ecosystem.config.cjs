const fs = require('node:fs')
const path = require('node:path')

function loadEnvFile(filePath) {
  const vars = {}
  if (!fs.existsSync(filePath)) return vars
  const lines = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const idx = trimmed.indexOf('=')
    if (idx === -1) continue
    const key = trimmed.slice(0, idx).trim()
    let val = trimmed.slice(idx + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    vars[key] = val
  }
  return vars
}

const envVars = loadEnvFile(path.join(__dirname, '.env'))

module.exports = {
  apps: [
    {
      name: 'fabneon-ssr',
      cwd: '/var/www/fabneon.com/app',
      script: './.output/server/index.mjs',
      exec_mode: 'fork',
      instances: 1,
      env: {
        NODE_ENV: 'production',
        PORT: 3002,
        HOST: '127.0.0.1',
        ...envVars,
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 3002,
        HOST: '127.0.0.1',
        ...envVars,
      },
    },
  ],
}
