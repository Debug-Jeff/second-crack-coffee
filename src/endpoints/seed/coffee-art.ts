import type { File } from 'payload'
import fs from 'fs/promises'
import path from 'path'
import sharp from 'sharp'

async function loadPublicImageOrFallback(
  relPath: string,
  fallbackName: string,
  color: string,
): Promise<File> {
  const fullPath = path.resolve(process.cwd(), 'public', relPath)
  try {
    const buffer = await fs.readFile(fullPath)
    const isJpg = relPath.toLowerCase().endsWith('.jpg') || relPath.toLowerCase().endsWith('.jpeg')
    return {
      name: path.basename(relPath),
      data: buffer,
      mimetype: isJpg ? 'image/jpeg' : 'image/png',
      size: buffer.byteLength,
    }
  } catch {
    const svg = `<svg width="1200" height="1200" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="1200" fill="${color}"/></svg>`
    const buffer = await sharp(Buffer.from(svg)).jpeg({ quality: 90 }).toBuffer()
    return {
      name: fallbackName,
      data: buffer,
      mimetype: 'image/jpeg',
      size: buffer.byteLength,
    }
  }
}

export async function generateSecondCrackSeedMedia() {
  const [espressoBag, nyeriDarkBag, nyeriLightBag, kirinyagaBag, heroBanner] = await Promise.all([
    loadPublicImageOrFallback('images/lot-kiambu.jpg', 'kiambu-house-espresso.jpg', '#2A1A12'),
    loadPublicImageOrFallback('images/lot-nyeri.jpg', 'nyeri-aa-whole-bean.jpg', '#141210'),
    loadPublicImageOrFallback('images/bar-pourover.jpg', 'nyeri-aa-pour-over.jpg', '#FAF9F6'),
    loadPublicImageOrFallback('images/lot-kirinyaga.jpg', 'kirinyaga-peaberry.jpg', '#5D6B54'),
    loadPublicImageOrFallback('images/hero-cafe.jpg', 'second-crack-hero.jpg', '#141210'),
  ])

  return {
    espressoBag,
    nyeriDarkBag,
    nyeriLightBag,
    kirinyagaBag,
    heroBanner,
  }
}
