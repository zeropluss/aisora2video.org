'use client'

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug } from '@/lib/blogData'

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    return notFound()
  }

  // Convert markdown-style content to HTML-ish display
  const formatContent = (content: string) => {
    return content.split('\n\n').map((paragraph, index) => {
      // Handle headers
      if (paragraph.startsWith('# ')) {
        return <h1 key={index} className="text-4xl font-bold text-slate-900 mb-6 mt-8">{paragraph.replace('# ', '')}</h1>
      }
      if (paragraph.startsWith('## ')) {
        return <h2 key={index} className="text-3xl font-bold text-slate-900 mb-4 mt-8">{paragraph.replace('## ', '')}</h2>
      }
      if (paragraph.startsWith('### ')) {
        return <h3 key={index} className="text-2xl font-semibold text-slate-900 mb-3 mt-6">{paragraph.replace('### ', '')}</h3>
      }
      
      // Handle code blocks
      if (paragraph.startsWith('```') && paragraph.endsWith('```')) {
        const code = paragraph.replace(/```/g, '').trim()
        return (
          <div key={index} className="bg-slate-100 rounded-lg p-4 my-4 font-mono text-sm overflow-x-auto border border-slate-300">
            <pre className="whitespace-pre-wrap">{code}</pre>
          </div>
        )
      }

      // Handle bullet lists
      if (paragraph.includes('\n- ') || paragraph.startsWith('- ')) {
        const items = paragraph.split('\n').filter(line => line.startsWith('- '))
        return (
          <ul key={index} className="list-disc list-inside space-y-2 my-4 ml-4">
            {items.map((item, i) => (
              <li key={i} className="text-slate-700 leading-relaxed">{item.replace('- ', '')}</li>
            ))}
          </ul>
        )
      }

      // Handle numbered lists  
      if (paragraph.match(/^\d+\./)) {
        const items = paragraph.split('\n').filter(line => /^\d+\./.test(line))
        return (
          <ol key={index} className="list-decimal list-inside space-y-2 my-4 ml-4">
            {items.map((item, i) => (
              <li key={i} className="text-slate-700 leading-relaxed">{item.replace(/^\d+\.\s*/, '')}</li>
            ))}
          </ol>
        )
      }

      // Handle bold text
      const boldText = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-slate-900">$1</strong>')

      // Regular paragraphs
      return (
        <p 
          key={index} 
          className="text-slate-700 leading-relaxed mb-4"
          dangerouslySetInnerHTML={{ __html: boldText }}
        />
      )
    })
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Link href="/" className="hover:text-primary-600">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary-600">Blog</Link>
            <span>/</span>
            <span className="text-slate-900">{post.title}</span>
          </div>
        </nav>

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full capitalize">
              {post.category}
            </span>
            <span className="text-sm text-slate-500">{post.date}</span>
            <span className="text-sm text-slate-500">•</span>
            <span className="text-sm text-slate-500">{post.readTime}</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {post.title}
          </h1>
          
          <p className="text-xl text-slate-600">
            {post.excerpt}
          </p>
        </header>

        {/* Article Content */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 md:p-12">
          <div className="prose prose-slate max-w-none">
            {formatContent(post.content)}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/blog"
            className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>

          <Link 
            href="/prompts"
            className="inline-flex items-center bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            Explore Prompts
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Related Articles */}
        <div className="mt-16 border-t border-slate-200 pt-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Continue Reading</h2>
          <div className="text-center py-8">
            <p className="text-slate-600 mb-4">More articles coming soon!</p>
            <Link 
              href="/blog"
              className="text-primary-600 font-medium hover:text-primary-700"
            >
              View all articles →
            </Link>
          </div>
        </div>
      </article>
    </div>
  )
}
