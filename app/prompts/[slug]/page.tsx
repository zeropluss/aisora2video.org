import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPromptBySlug, getRelatedPrompts, getAllPrompts } from '@/lib/prompts'
import { Prompt } from '@/lib/types'
import CopyButton from '@/components/CopyButton'
import PromptCard from '@/components/PromptCard'

interface PromptDetailPageProps {
  params: {
    slug: string
  }
}

// Generate static params for all prompts
export async function generateStaticParams() {
  const prompts = getAllPrompts()
  return prompts.map((prompt) => ({
    slug: prompt.slug,
  }))
}

export default function PromptDetailPage({ params }: PromptDetailPageProps) {
  const prompt = getPromptBySlug(params.slug)
  
  if (!prompt) {
    notFound()
  }

  const relatedPrompts = getRelatedPrompts(prompt)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center space-x-2 text-sm text-slate-600">
            <li>
              <Link href="/" className="hover:text-primary-600">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/prompts" className="hover:text-primary-600">
                Prompt Library
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href={`/prompts?category=${prompt.category.primary}`} className="hover:text-primary-600">
                {prompt.category.primary}
              </Link>
            </li>
            <li>/</li>
            <li className="text-slate-900 font-medium">
              {prompt.title.en}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-soft border border-slate-200 p-6 mb-6">
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                {prompt.title.en}
              </h1>
              <p className="text-lg text-slate-600 mb-4">
                {prompt.description.en}
              </p>
              <div className="flex items-center space-x-4 text-sm text-slate-500">
                <span className="bg-slate-100 px-2 py-1 rounded">
                  {prompt.category.primary}
                </span>
                <span>•</span>
                <span>Updated {new Date(prompt.updatedAt).toLocaleDateString('en-US')}</span>
                <span>•</span>
                <span>Version {prompt.version}</span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-lg shadow-soft border border-slate-200 p-6 mb-6">
              <h2 className="text-xl font-semibold text-slate-900 mb-3">
                Description
              </h2>
              <p className="text-slate-700 leading-relaxed">
                {prompt.description.en}
              </p>
            </div>

            {/* Videos */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                📹 案例视频 ({prompt.media.videos.length}个)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {prompt.media.videos.map((video, index) => (
                  <div key={index} className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                    <iframe
                      src={video.replace('watch?v=', 'embed/')}
                      title={`案例视频 ${index + 1}`}
                      className="w-full h-full"
                      allowFullScreen
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Structure Template */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                📐 结构化模板
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">[Subject] - 主体对象</h3>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded border-l-4 border-primary-500">
                    {prompt.structure.subject}
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">[Action] - 动作/行为</h3>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded border-l-4 border-primary-500">
                    {prompt.structure.action}
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">[Environment] - 环境/场景</h3>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded border-l-4 border-primary-500">
                    {prompt.structure.environment}
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">[Camera] - 镜头设置</h3>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded border-l-4 border-primary-500">
                    {prompt.structure.camera}
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">[Lighting] - 光照条件</h3>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded border-l-4 border-primary-500">
                    {prompt.structure.lighting}
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">[Style] - 视觉风格</h3>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded border-l-4 border-primary-500">
                    {prompt.structure.style}
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">[Technical] - 技术参数</h3>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded border-l-4 border-primary-500">
                    {prompt.structure.technical}
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">[Constraints] - 约束条件</h3>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded border-l-4 border-primary-500">
                    {prompt.structure.constraints}
                  </p>
                </div>
              </div>
            </div>

            {/* Failure Analysis */}
            {prompt.testData.failures.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  ⚠️ 失败分析
                </h2>
                <div className="space-y-3">
                  {prompt.testData.failures.map((failure, index) => (
                    <div key={index} className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-medium text-yellow-800 mb-1">
                            问题: {failure.issue}
                          </h3>
                          <p className="text-yellow-700 text-sm mb-2">
                            出现次数: {failure.count}/{prompt.testData.testCount}
                          </p>
                          <p className="text-yellow-700 text-sm">
                            解决方案: {failure.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Test Data */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                📊 测试数据
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sora版本:</span>
                  <span className="font-medium">{prompt.testData.soraVersion}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">测试次数:</span>
                  <span className="font-medium">{prompt.testData.testCount}次</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">成功次数:</span>
                  <span className="font-medium text-green-600">{prompt.testData.successCount}次</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">成功率:</span>
                  <span className="font-medium text-green-600">{prompt.testData.successRate}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">平均生成时间:</span>
                  <span className="font-medium">{prompt.testData.avgGenerationTime}分钟</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">测试日期:</span>
                  <span className="font-medium">{new Date(prompt.testData.testDate).toLocaleDateString('zh-CN')}</span>
                </div>
              </div>
            </div>

            {/* Full Prompt */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                📝 完整提示词
              </h3>
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {prompt.prompt.full}
                </p>
              </div>
              <CopyButton text={prompt.prompt.full} />
            </div>

            {/* Optimal Parameters */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                ⚙️ 最佳参数
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">分辨率:</span>
                  <span className="font-medium">{prompt.parameters.optimal.resolution}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">时长:</span>
                  <span className="font-medium">{prompt.parameters.optimal.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">风格:</span>
                  <span className="font-medium">{prompt.parameters.optimal.style}</span>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                💡 优化建议
              </h3>
              <ul className="space-y-2">
                {prompt.tips.zh.map((tip, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start">
                    <span className="text-primary-500 mr-2">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Prompts */}
            {relatedPrompts.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  🔗 相关提示词
                </h3>
                <div className="space-y-4">
                  {relatedPrompts.map((relatedPrompt) => (
                    <Link
                      key={relatedPrompt.id}
                      href={`/prompts/${relatedPrompt.slug}`}
                      className="block p-3 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-sm transition-all"
                    >
                      <h4 className="font-medium text-gray-900 text-sm mb-1">
                        {relatedPrompt.title.zh}
                      </h4>
                      <p className="text-xs text-gray-600 mb-2">
                        {relatedPrompt.description.zh}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {relatedPrompt.category.primary}
                        </span>
                        <span className="text-xs text-green-600 font-medium">
                          {relatedPrompt.testData.successRate}%
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
