import { notFound } from 'next/navigation'
import { getBlogPosts, getBlogPostBySlug } from 'src/lib/api/blog'
import { buildBlogPostMetadata } from 'src/lib/seo/metadata'
import { buildBlogPostJsonLd } from 'src/lib/seo/jsonld'
import JsonLd from 'src/components/seo/json-ld'

export async function generateMetadata({ params }) {
  const post = await getBlogPostBySlug(params.slug)
  if (!post) return {}
  return buildBlogPostMetadata(post)
}

export async function generateStaticParams() {
  const posts = await getBlogPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export default async function BlogPostPage({ params }) {
  const post = await getBlogPostBySlug(params.slug)
  if (!post) notFound()

  return (
    <>
      <JsonLd data={buildBlogPostJsonLd(post)} />
      <div>Post: {post.title}</div>
    </>
  )
}