import { readFile } from 'node:fs/promises'
import { basename, join } from 'node:path'

export async function GET(_request: Request, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params
  if (basename(filename) !== filename || filename.includes('..') || !filename.toLowerCase().endsWith('.gif')) {
    return new Response('Not found', { status: 404 })
  }

  try {
    const image = await readFile(join(process.cwd(), 'gifs', filename))
    return new Response(image, {
      headers: {
        'Content-Type': 'image/gif',
        'Cache-Control': 'public, max-age=3600',
      },
    })
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      return new Response('Not found', { status: 404 })
    }
    throw error
  }
}
