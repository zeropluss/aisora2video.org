import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Resources - AISora2Video | Free Tools, Templates & Learning Materials',
  description: 'Access free Sora AI video generation resources including prompt templates, tutorials, best practices guides, and industry-specific tools for creators and businesses.',
  keywords: 'Sora resources, AI video tools, prompt templates, video generation guides, free Sora tools, AI video resources',
}

export default function ResourcesPage() {
  const resourceCategories = [
    {
      title: "Prompt Templates",
      description: "Ready-to-use Sora prompt templates for various industries and use cases",
      icon: "📝",
      resources: [
        {
          name: "E-commerce Product Showcase Pack",
          description: "20+ tested prompts for product videos, 360° rotations, and lifestyle shots",
          type: "Template Pack",
          downloads: "2.3k"
        },
        {
          name: "Architecture Visualization Collection",
          description: "Professional prompts for building tours, interior spaces, and concept visualization",
          type: "Template Pack",
          downloads: "1.8k"
        },
        {
          name: "Marketing & Branding Toolkit",
          description: "Logo animations, brand stories, and promotional video prompts",
          type: "Template Pack",
          downloads: "3.1k"
        }
      ]
    },
    {
      title: "Learning Guides",
      description: "Comprehensive guides and tutorials for mastering Sora AI video generation",
      icon: "📚",
      resources: [
        {
          name: "Complete Sora Prompt Engineering Guide",
          description: "Step-by-step guide to creating effective prompts with real examples",
          type: "PDF Guide",
          downloads: "5.2k"
        },
        {
          name: "Video Quality Optimization Checklist",
          description: "Best practices for achieving consistent, high-quality results",
          type: "Checklist",
          downloads: "4.7k"
        },
        {
          name: "Industry-Specific Prompt Strategies",
          description: "Tailored approaches for different business sectors and use cases",
          type: "Guide",
          downloads: "3.9k"
        }
      ]
    },
    {
      title: "Tools & Utilities",
      description: "Free tools to help you create, test, and optimize your Sora prompts",
      icon: "🛠️",
      resources: [
        {
          name: "Prompt Structure Validator",
          description: "Online tool to check if your prompts follow best practices",
          type: "Web Tool",
          downloads: "6.8k"
        },
        {
          name: "Success Rate Calculator",
          description: "Estimate the effectiveness of your prompts before testing",
          type: "Calculator",
          downloads: "2.1k"
        },
        {
          name: "Batch Prompt Generator",
          description: "Generate multiple prompt variations for A/B testing",
          type: "Generator",
          downloads: "1.5k"
        }
      ]
    },
    {
      title: "Industry Reports",
      description: "Research and insights on AI video generation trends and best practices",
      icon: "📊",
      resources: [
        {
          name: "2025 AI Video Generation Trends Report",
          description: "Comprehensive analysis of current trends and future predictions",
          type: "Research Report",
          downloads: "8.9k"
        },
        {
          name: "Success Rate Analysis by Industry",
          description: "Detailed breakdown of prompt effectiveness across different sectors",
          type: "Data Report",
          downloads: "4.3k"
        },
        {
          name: "Cost-Benefit Analysis: Sora vs Traditional Video",
          description: "ROI comparison for AI-generated vs traditional video production",
          type: "Business Report",
          downloads: "2.7k"
        }
      ]
    }
  ]

  const featuredResources = [
    {
      title: "Ultimate Sora Prompt Engineering Masterclass",
      description: "Complete video course covering everything from basics to advanced techniques",
      type: "Video Course",
      duration: "4.5 hours",
      level: "All Levels",
      rating: 4.9,
      students: "12.5k"
    },
    {
      title: "Sora Prompt Library Pro",
      description: "Premium collection of 500+ tested prompts with detailed success metrics",
      type: "Premium Library",
      prompts: "500+",
      successRate: "89%",
      rating: 4.8,
      users: "8.2k"
    },
    {
      title: "Weekly Sora Tips Newsletter",
      description: "Get the latest tips, tricks, and industry insights delivered weekly",
      type: "Newsletter",
      frequency: "Weekly",
      subscribers: "25k",
      rating: 4.7
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Free Resources & Tools
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Access our comprehensive collection of free Sora AI video generation resources, 
            including prompt templates, learning guides, tools, and industry insights.
          </p>
        </div>

        {/* Featured Resources */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            Featured Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredResources.map((resource, index) => (
              <div key={index} className="bg-white rounded-xl shadow-soft border border-slate-200 p-6 hover:shadow-medium transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-primary-50 text-primary-600 px-3 py-1 rounded-full text-xs font-medium">
                    {resource.type}
                  </span>
                  <div className="flex items-center">
                    <span className="text-yellow-400">★</span>
                    <span className="text-sm text-slate-600 ml-1">{resource.rating}</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {resource.title}
                </h3>
                
                <p className="text-slate-600 text-sm mb-4">
                  {resource.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>
                    {resource.duration && `${resource.duration} • `}
                    {resource.prompts && `${resource.prompts} • `}
                    {resource.frequency && `${resource.frequency} • `}
                    {resource.level && resource.level}
                    {resource.successRate && `${resource.successRate} success rate`}
                  </span>
                  <span>
                    {resource.students && `${resource.students} students`}
                    {resource.users && `${resource.users} users`}
                    {resource.subscribers && `${resource.subscribers} subscribers`}
                  </span>
                </div>
                
                <button className="w-full mt-4 bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                  Access Free
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Resource Categories */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            Browse by Category
          </h2>
          <div className="space-y-12">
            {resourceCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl shadow-soft border border-slate-200 p-8">
                <div className="flex items-center mb-6">
                  <span className="text-3xl mr-4">{category.icon}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      {category.title}
                    </h3>
                    <p className="text-slate-600">
                      {category.description}
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {category.resources.map((resource, resourceIndex) => (
                    <div key={resourceIndex} className="border border-slate-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-medium">
                          {resource.type}
                        </span>
                        <span className="text-xs text-slate-500">
                          {resource.downloads} downloads
                        </span>
                      </div>
                      
                      <h4 className="font-semibold text-slate-900 mb-2">
                        {resource.name}
                      </h4>
                      
                      <p className="text-slate-600 text-sm mb-3">
                        {resource.description}
                      </p>
                      
                      <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                        Download Free →
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="mt-16 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Stay Updated with Latest Resources
          </h2>
          <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
            Get notified when we release new templates, tools, and guides. 
            Join our community of 25,000+ creators and businesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-accent-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-600 transition-colors">
              Subscribe
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
