import Link from 'next/link'

interface Prompt {
  id: string
  slug: string
  title: {
    zh: string
    en: string
  }
  description: {
    zh: string
    en: string
  }
  category: {
    primary: string
    secondary: string
  }
  testData: {
    successRate: number
    testCount: number
  }
  media: {
    thumbnail: string
  }
}

interface PromptCardProps {
  prompt: Prompt
}

export default function PromptCard({ prompt }: PromptCardProps) {
  return (
    <Link
      href={`/prompts/${prompt.slug}`}
      className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-primary-300 hover:shadow-lg transition-all duration-200"
    >
      <div className="aspect-video bg-gray-100 relative overflow-hidden">
        <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gradient-to-br from-gray-100 to-gray-200">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
        
        {/* Success Rate Badge */}
        <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
          {prompt.testData.successRate}%
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
          {prompt.title.en}
        </h3>
        
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {prompt.description.en}
        </p>
        
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="bg-gray-100 px-2 py-1 rounded">
            {prompt.category.primary}
          </span>
          <span>
            {prompt.testData.testCount} tests
          </span>
        </div>
      </div>
    </Link>
  )
}
