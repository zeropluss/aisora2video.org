import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog - AISora2Video | Latest Tips, Tutorials & Industry Insights',
  description: 'Discover the latest Sora AI video generation tips, tutorials, and industry insights. Learn advanced prompt engineering techniques and stay updated with AI video trends.',
  keywords: 'Sora blog, AI video tips, prompt engineering, video generation tutorials, AI video trends, Sora tutorials',
}

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "Mastering Sora Prompt Engineering: A Complete Guide",
      excerpt: "Learn the fundamentals of creating effective Sora prompts that generate high-quality AI videos consistently.",
      date: "2025-10-01",
      readTime: "8 min read",
      category: "Tutorial",
      slug: "mastering-sora-prompt-engineering"
    },
    {
      id: 2,
      title: "10 Essential Sora Prompts for E-commerce Video Marketing",
      excerpt: "Discover the most effective Sora prompts for creating compelling product videos that drive sales and engagement.",
      date: "2025-09-28",
      readTime: "6 min read",
      category: "Marketing",
      slug: "essential-sora-prompts-ecommerce"
    },
    {
      id: 3,
      title: "The Science Behind Sora's Success Rate: What Makes a Prompt Work",
      excerpt: "Dive deep into the technical aspects of Sora prompt engineering and understand why some prompts succeed while others fail.",
      date: "2025-09-25",
      readTime: "10 min read",
      category: "Technical",
      slug: "science-behind-sora-success-rate"
    },
    {
      id: 4,
      title: "Industry Spotlight: How Architects Use Sora for Project Visualization",
      excerpt: "Explore real-world applications of Sora in architecture and learn how professionals create stunning building visualizations.",
      date: "2025-09-22",
      readTime: "7 min read",
      category: "Case Study",
      slug: "architects-sora-project-visualization"
    },
    {
      id: 5,
      title: "Common Sora Mistakes and How to Avoid Them",
      excerpt: "Learn from the most frequent mistakes in Sora prompt creation and discover proven strategies to improve your success rate.",
      date: "2025-09-20",
      readTime: "5 min read",
      category: "Tips",
      slug: "common-sora-mistakes-avoid"
    },
    {
      id: 6,
      title: "The Future of AI Video Generation: Trends and Predictions",
      excerpt: "Get insights into the evolving landscape of AI video generation and what the future holds for creators and businesses.",
      date: "2025-09-18",
      readTime: "9 min read",
      category: "Industry",
      slug: "future-ai-video-generation-trends"
    }
  ]

  const categories = [
    { name: "All", count: 6, active: true },
    { name: "Tutorial", count: 1, active: false },
    { name: "Marketing", count: 1, active: false },
    { name: "Technical", count: 1, active: false },
    { name: "Case Study", count: 1, active: false },
    { name: "Tips", count: 1, active: false },
    { name: "Industry", count: 1, active: false }
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            AISora2Video Blog
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Discover the latest Sora AI video generation tips, tutorials, and industry insights. 
            Learn advanced prompt engineering techniques and stay updated with AI video trends.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-soft border border-slate-200 p-6 sticky top-20">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Categories
              </h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.name}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      category.active
                        ? 'bg-primary-50 text-primary-600 font-medium'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {category.name} ({category.count})
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                  Newsletter
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Get the latest Sora tips and industry insights delivered to your inbox.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  <button className="w-full bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="grid gap-8">
              {blogPosts.map((post) => (
                <article key={post.id} className="bg-white rounded-xl shadow-soft border border-slate-200 overflow-hidden hover:shadow-medium transition-shadow">
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="bg-primary-50 text-primary-600 px-3 py-1 rounded-full text-xs font-medium">
                        {post.category}
                      </span>
                      <span className="text-slate-500 text-sm">
                        {new Date(post.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                      <span className="text-slate-500 text-sm">
                        {post.readTime}
                      </span>
                    </div>
                    
                    <h2 className="text-2xl font-bold text-slate-900 mb-3 hover:text-primary-600 transition-colors">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h2>
                    
                    <p className="text-slate-600 leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                    
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                    >
                      Read More
                      <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center">
              <nav className="flex items-center space-x-2">
                <button className="px-3 py-2 text-slate-500 hover:text-slate-700">
                  Previous
                </button>
                <button className="px-3 py-2 bg-primary-600 text-white rounded-lg">
                  1
                </button>
                <button className="px-3 py-2 text-slate-500 hover:text-slate-700">
                  2
                </button>
                <button className="px-3 py-2 text-slate-500 hover:text-slate-700">
                  3
                </button>
                <button className="px-3 py-2 text-slate-500 hover:text-slate-700">
                  Next
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
