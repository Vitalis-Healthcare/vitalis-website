import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkHtml from 'remark-html'

const contentDir = path.join(process.cwd(), 'content/blog')

export interface PostFrontmatter {
  title: string
  date: string
  dateFormatted: string
  excerpt: string
  category: string
  author?: string
  image?: string
  metaTitle?: string
  metaDescription?: string
}

export interface Post extends PostFrontmatter {
  slug: string
  contentHtml: string
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(contentDir)) return []
  return fs
    .readdirSync(contentDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''))
}

// Real publish dates for the sitemap, so Google can tell what actually changed.
export function getPostDate(slug: string): Date | undefined {
  const { data } = matter(fs.readFileSync(path.join(contentDir, `${slug}.md`), 'utf8'))
  const d = data.date ? new Date(data.date) : undefined
  return d && !Number.isNaN(d.getTime()) ? d : undefined
}

export async function getPost(slug: string): Promise<Post | null> {
  const filePath = path.join(contentDir, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  const processed = await remark().use(remarkHtml).process(content)

  return {
    slug,
    title: data.title ?? '',
    date: data.date ?? '',
    dateFormatted: data.dateFormatted ?? data.date ?? '',
    excerpt: data.excerpt ?? '',
    category: data.category ?? 'General',
    author: data.author ?? 'Vitalis HealthCare',
    image: data.image ?? null,
    metaTitle: data.metaTitle ?? null,
    metaDescription: data.metaDescription ?? null,
    contentHtml: processed.toString(),
  }
}

export async function getAllPosts(): Promise<Post[]> {
  const slugs = getPostSlugs()
  const posts = await Promise.all(slugs.map(getPost))
  return (posts.filter(Boolean) as Post[]).sort((a, b) =>
    b.date.localeCompare(a.date)
  )
}
