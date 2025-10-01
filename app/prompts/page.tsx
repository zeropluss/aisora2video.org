'use client'

import { useState } from 'react'

export default function PromptsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'ecommerce', name: 'E-commerce' },
    { id: 'content', name: 'Content Creation' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'architecture', name: 'Architecture' },
    { id: 'education', name: 'Education' },
    { id: 'art', name: 'Art & Creative' },
  ]

  const prompts = [
    { id: '1', title: 'Product Showcase - Rotating View', category: 'ecommerce', description: 'Professional product photography with smooth 360-degree rotation', successRate: 92, testCount: 15, icon: '🛒' },
    { id: '2', title: 'Cinematic B-Roll - Urban Lifestyle', category: 'content', description: 'Dynamic city street scenes with natural lighting', successRate: 88, testCount: 12, icon: '🎬' },
    { id: '3', title: 'Brand Story - Corporate Overview', category: 'marketing', description: 'Professional corporate environment', successRate: 90, testCount: 18, icon: '📱' },
    { id: '4', title: 'Architecture Tour - Interior', category: 'architecture', description: 'Smooth camera movement through spaces', successRate: 85, testCount: 14, icon: '🏗️' },
    { id: '5', title: 'Educational Animation', category: 'education', description: 'Clear visualization of processes', successRate: 87, testCount: 16, icon: '📚' },
    { id: '6', title: 'Abstract Art - Flowing Colors', category: 'art', description: 'Mesmerizing color transitions', successRate: 91, testCount: 13, icon: '🎨' },
  ]

  const filteredPrompts = selectedCategory === 'all' ? prompts : prompts.filter(p => p.category === selectedCategory)

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-blue-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold text-slate-900 mb-4 text-center">Prompt Library</h1>
          <p className="text-xl text-slate-600 text-center">Browse our collection of battle-tested Sora prompts</p>
        </div>
      </section>

      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button key={cat.id} onClick={() => setSelectedCategory(cat.id)} className={`px-4 py-2 rounded-lg font-medium ${selectedCategory === cat.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-slate-600 mb-6">Showing {filteredPrompts.length} prompts</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrompts.map((prompt) => (
              <div key={prompt.id} className="bg-white border rounded-xl overflow-hidden hover:shadow-lg transition">
                <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center relative">
                  <span className="text-6xl">{prompt.icon}</span>
                  <div className="absolute top-3 right-3 bg-green-500 text-white text-sm font-semibold px-3 py-1 rounded-full">{prompt.successRate}%</div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-slate-900 mb-2">{prompt.title}</h3>
                  <p className="text-sm text-slate-600 mb-4">{prompt.description}</p>
                  <div className="flex justify-between text-sm">
                    <span className="bg-slate-100 px-3 py-1 rounded">{categories.find(c => c.id === prompt.category)?.name}</span>
                    <span className="text-slate-500">{prompt.testCount} tests</span>
                  </div>
                  <button className="w-full mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">View Details</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
