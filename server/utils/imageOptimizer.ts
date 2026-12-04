import { join } from 'path'
import { randomUUID } from 'node:crypto'
import fs from 'fs/promises'
import { existsSync } from 'fs'

export async function optimizeAndSaveFile(buffer: Buffer, filename: string, folder: string = 'uploads'): Promise<string> {
  const config = useRuntimeConfig()
  let baseDir = join(process.cwd(), 'public')
  if (config.uploadDir) {
    baseDir = config.uploadDir
  }

  const destDir = join(baseDir, folder)
  if (!existsSync(destDir)) {
    await fs.mkdir(destDir, { recursive: true })
  }

  const ext = filename.split('.').pop()?.toLowerCase() || 'jpg'
  const isImage = ['jpg', 'jpeg', 'png', 'webp', 'avif', 'gif'].includes(ext)
  const uniqueId = randomUUID()

  if (isImage && ext !== 'gif') {
    try {
      const sharp = (await import('sharp')).default
      const newFilename = `${uniqueId}.webp`
      const destPath = join(destDir, newFilename)

      await sharp(buffer)
        .resize(1920, null, { withoutEnlargement: true })
        .webp({ quality: 88, effort: 5 })
        .toFile(destPath)

      return `/${folder}/${newFilename}`
    } catch (sharpErr: any) {
      console.warn('[Upload] Sharp fallback:', sharpErr.message)
      const newFilename = `${uniqueId}.${ext}`
      await fs.writeFile(join(destDir, newFilename), buffer)
      return `/${folder}/${newFilename}`
    }
  } else {
    const allowedExts = ['pdf', 'doc', 'docx', 'txt', 'gif', 'mp4', 'webm', 'svg']
    if (!allowedExts.includes(ext)) {
      throw new Error(`File type .${ext} is not allowed.`)
    }
    const newFilename = `${uniqueId}.${ext}`
    await fs.writeFile(join(destDir, newFilename), buffer)
    return `/${folder}/${newFilename}`
  }
}
