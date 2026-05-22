import { buildBlogMetadata } from 'src/lib/seo/metadata'
import JsonLd from 'src/components/seo/json-ld'
import { getBlogPosts } from 'src/lib/api/blog'
import { buildFaqJsonLd } from 'src/lib/seo/jsonld'

export const metadata = buildBlogMetadata()

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <>
      <div>Blog — {posts.length} articles</div>
    </>
  )
}