'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All', count: 15 },
    { id: 'tutorial', name: 'Tutorial', count: 5 },
    { id: 'marketing', name: 'Marketing', count: 3 },
    { id: 'technical', name: 'Technical', count: 4 },
    { id: 'case-study', name: 'Case Study', count: 2 },
    { id: 'tips', name: 'Tips', count: 3 },
    { id: 'industry', name: 'Industry', count: 2 },
  ]

  const posts = [
    {
      id: '1',
      title: 'Getting Started with Sora: A Complete Beginner\'s Guide',
      category: 'tutorial',
      excerpt: 'Learn the fundamentals of creating stunning AI videos with Sora. This comprehensive guide covers everything from basic prompts to advanced techniques.',
      date: 'October 1, 2025',
      readTime: '8 min read',
      slug: 'getting-started-sora-guide'
    },
    {
      id: '2',
      title: 'E-commerce Product Videos: Best Practices for Conversion',
      category: 'marketing',
      excerpt: 'Discover the most effective Sora prompts for creating compelling product videos that drive sales and engagement.',
      date: 'September 28, 2025',
      readTime: '6 min read',
      slug: 'ecommerce-product-videos'
    },
    {
      id: '3',
      title: 'The Science Behind Sora\'s Success Rate: What Makes a Prompt Work',
      category: 'technical',
      excerpt: 'Dive deep into the technical aspects of Sora prompt engineering and understand why some prompts succeed while others fail.',
      date: 'September 25, 2025',
      readTime: '10 min read',
      slug: 'sora-success-rate-science'
    },
    {
      id: '4',
      title: 'Industry Spotlight: How Architects Use Sora for Project Visualization',
      category: 'case-study',
      excerpt: 'Explore real-world applications of Sora in architecture and learn how professionals create stunning building visualizations.',
      date: 'September 22, 2025',
      readTime: '7 min read',
      slug: 'architects-use-sora'
    },
    {
      id: '5',
      title: '10 Quick Tips to Improve Your Sora Video Quality',
      category: 'tips',
      excerpt: 'Simple yet effective techniques to instantly enhance your AI-generated videos. Boost quality with these proven tips.',
      date: 'September 20, 2025',
      readTime: '5 min read',
      slug: 'improve-sora-quality-tips'
    },
    {
      id: '6',
      title: 'Mastering Camera Angles in Sora: A Cinematographer\'s Perspective',
      category: 'tutorial',
      excerpt: 'Professional cinematography techniques adapted for AI video generation. Learn how to specify camera movements and angles effectively.',
      date: 'September 18, 2025',
      readTime: '9 min read',
      slug: 'mastering-camera-angles'
    },
    {
      id: '7',
      title: 'Creating Viral Social Media Content with Sora',
      category: 'marketing',
      excerpt: 'Strategies for generating attention-grabbing short-form videos optimized for Instagram, TikTok, and YouTube Shorts.',
      date: 'September 15, 2025',
      readTime: '6 min read',
      slug: 'viral-social-media-content'
    },
    {
      id: '8',
      title: 'Understanding Sora\'s Lighting Parameters',
      category: 'technical',
      excerpt: 'A technical deep dive into how lighting parameters affect your AI videos and how to achieve professional-quality illumination.',
      date: 'September 12, 2025',
      readTime: '11 min read',
      slug: 'sora-lighting-parameters'
    },
    {
      id: '9',
      title: 'Success Story: Fashion Brand\'s $50K Campaign Created with Sora',
      category: 'case-study',
      excerpt: 'How a startup fashion brand created an entire marketing campaign using AI-generated videos and achieved remarkable ROI.',
      date: 'September 10, 2025',
      readTime: '8 min read',
      slug: 'fashion-brand-success-story'
    },
    {
      id: '10',
      title: 'Common Mistakes to Avoid When Writing Sora Prompts',
      category: 'tips',
      excerpt: 'Learn from others\' failures. Discover the most common prompt mistakes and how to avoid them in your projects.',
      date: 'September 8, 2025',
      readTime: '7 min read',
      slug: 'common-prompt-mistakes'
    },
    {
      id: '11',
      title: 'Advanced Tutorial: Multi-Scene Video Sequences',
      category: 'tutorial',
      excerpt: 'Take your skills to the next level. Learn how to create complex, multi-scene video sequences with seamless transitions.',
      date: 'September 5, 2025',
      readTime: '12 min read',
      slug: 'multi-scene-sequences'
    },
    {
      id: '12',
      title: 'The Future of AI Video: Industry Trends and Predictions',
      category: 'industry',
      excerpt: 'Expert insights on where AI video generation is heading and what it means for content creators and businesses.',
      date: 'September 3, 2025',
      readTime: '9 min read',
      slug: 'future-ai-video-trends'
    },
    {
      id: '13',
      title: 'Optimizing Sora for Different Video Resolutions',
      category: 'technical',
      excerpt: 'Technical guide to choosing the right resolution and aspect ratio for your specific use case and platform.',
      date: 'August 30, 2025',
      readTime: '6 min read',
      slug: 'optimizing-video-resolutions'
    },
    {
      id: '14',
      title: 'B-Roll Mastery: Creating Professional Supporting Footage',
      category: 'tutorial',
      excerpt: 'Essential techniques for generating high-quality B-roll footage that enhances your main content and storytelling.',
      date: 'August 28, 2025',
      readTime: '8 min read',
      slug: 'broll-mastery-guide'
    },
    {
      id: '15',
      title: 'AI Video Ethics: Best Practices for Responsible Creation',
      category: 'industry',
      excerpt: 'Navigate the ethical considerations of AI-generated content. Learn about disclosure, copyright, and responsible usage.',
      date: 'August 25, 2025',
      readTime: '10 min read',
      slug: 'ai-video-ethics'
    },
  ]

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory)

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 text-center">
            Blog & Resources
          </h1>
          <p className="text-xl text-slate-600 text-center max-w-3xl mx-auto">
            Guides, tutorials, and insights to help you master Sora AI video generation
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            {/* Categories */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Categories</h2>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-primary-100 text-primary-700 font-medium'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{category.name}</span>
                      <span className="text-sm text-slate-400">({category.count})</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-2">Newsletter</h2>
              <p className="text-sm text-slate-600 mb-4">
                Get the latest Sora tips and industry insights delivered to your inbox.
              </p>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button className="w-full bg-primary-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors">
                Subscribe
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            <div className="mb-6 flex justify-between items-center">
              <p className="text-slate-600">
                Showing <strong>{filteredPosts.length}</strong> {filteredPosts.length === 1 ? 'article' : 'articles'}
              </p>
            </div>

            <div className="space-y-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full">
                        {categories.find(c => c.id === post.category)?.name}
                      </span>
                      <span className="text-sm text-slate-500">{post.date}</span>
                      <span className="text-sm text-slate-500">•</span>
                      <span className="text-sm text-slate-500">{post.readTime}</span>
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 mb-3 hover:text-primary-600 transition-colors">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-slate-600 mb-4 leading-relaxed">
                      {post.excerpt}
                    </p>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors"
                    >
                      Read More
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination placeholder */}
            {filteredPosts.length > 10 && (
              <div className="mt-8 flex justify-center gap-2">
                <button className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                  Previous
                </button>
                <button className="px-4 py-2 bg-primary-600 text-white rounded-lg">
                  1
                </button>
                <button className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                  2
                </button>
                <button className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                  Next
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
