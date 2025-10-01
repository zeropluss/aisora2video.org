export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-center">
            About AISora2Video
          </h1>
          <p className="text-xl text-slate-600 text-center max-w-3xl mx-auto">
            The most comprehensive and reliable Sora prompt database, built by AI video creators for AI video creators
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">🎯</span>
            <h2 className="text-3xl font-bold text-slate-900">Our Mission</h2>
          </div>
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            AISora2Video was created to solve a critical problem in the AI video generation community: the lack of reliable, tested prompts for OpenAI's Sora. While Sora offers incredible potential, crafting effective prompts remains challenging and time-consuming.
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            Our mission is to democratize access to high-quality Sora prompts by providing a comprehensive, battle-tested library that saves creators time and delivers consistent results.
          </p>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">⭐</span>
            <h2 className="text-3xl font-bold text-slate-900">What Makes Us Different</h2>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Real Testing Data
              </h3>
              <p className="text-slate-600">
                Every prompt in our library has been tested a minimum of 10 times. We document success rates, failure patterns, and optimal parameter settings based on actual generation results.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Structured Approach
              </h3>
              <p className="text-slate-600">
                Our prompts follow a proven structure optimized for Sora's AI. Each template includes specific sections for subject, action, setting, style, and technical details.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Comprehensive Coverage
              </h3>
              <p className="text-slate-600">
                From e-commerce to architecture, education to art, we cover 12 major industries with specialized prompts tailored to each use case.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Continuous Improvement
              </h3>
              <p className="text-slate-600">
                We regularly update our prompts based on user feedback and new Sora capabilities, ensuring you always have access to the most effective templates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Testing Process */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">🔬</span>
            <h2 className="text-3xl font-bold text-slate-900">Our Testing Process</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 text-primary-600 font-bold text-lg">1.</div>
              <div>
                <p className="text-slate-600">Design initial prompt based on use case requirements</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 text-primary-600 font-bold text-lg">2.</div>
              <div>
                <p className="text-slate-600">Run 10+ generation tests with various parameter combinations</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 text-primary-600 font-bold text-lg">3.</div>
              <div>
                <p className="text-slate-600">Document each result (success/failure and reasons)</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 text-primary-600 font-bold text-lg">4.</div>
              <div>
                <p className="text-slate-600">Analyze data and optimize the prompt</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 text-primary-600 font-bold text-lg">5.</div>
              <div>
                <p className="text-slate-600">Re-test to verify improvements</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 text-primary-600 font-bold text-lg">6.</div>
              <div>
                <p className="text-slate-600">Publish only when success rate reaches 80%+</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Criteria */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">✓</span>
            <h2 className="text-3xl font-bold text-slate-900">Success Criteria</h2>
          </div>
          
          <p className="text-slate-600 mb-6">We consider a generation successful when the output meets all of the following criteria:</p>
          
          <div className="space-y-3">
            <div className="flex gap-3 items-start">
              <span className="text-green-500 mt-1">✓</span>
              <p className="text-slate-600">Video subject is correctly rendered and clearly visible</p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-green-500 mt-1">✓</span>
              <p className="text-slate-600">Motion is natural and smooth, without artifacts</p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-green-500 mt-1">✓</span>
              <p className="text-slate-600">Scene quality is clear without visual distortions</p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-green-500 mt-1">✓</span>
              <p className="text-slate-600">No obvious errors (deformations, glitches, artifacts)</p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-green-500 mt-1">✓</span>
              <p className="text-slate-600">Meets physical and logical consistency requirements</p>
            </div>
          </div>
        </div>
      </section>

      {/* Failure Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">⚠️</span>
            <h2 className="text-3xl font-bold text-slate-900">Common Failure Patterns</h2>
          </div>
          
          <p className="text-slate-600 mb-6">Understanding why generations fail helps us optimize prompts. We track these common issues:</p>
          
          <div className="space-y-3">
            <div className="flex gap-3 items-start">
              <span className="text-red-500 mt-1">×</span>
              <p className="text-slate-600">Subject deformation or distortion</p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-red-500 mt-1">×</span>
              <p className="text-slate-600">Unnatural or jerky motion</p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-red-500 mt-1">×</span>
              <p className="text-slate-600">Scene modeling or quality issues</p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-red-500 mt-1">×</span>
              <p className="text-slate-600">Appearance of unexpected elements or artifacts</p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-red-500 mt-1">×</span>
              <p className="text-slate-600">Violations of physical laws or logic</p>
            </div>
          </div>
        </div>
      </section>

      {/* Data Transparency */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">📊</span>
            <h2 className="text-3xl font-bold text-slate-900">Data Transparency</h2>
          </div>
          
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            We believe in complete transparency. Every prompt page includes detailed test data showing:
          </p>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-slate-900 mb-2">Success Rate</h3>
              <p className="text-sm text-slate-600">Percentage of successful generations</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-slate-900 mb-2">Total Tests</h3>
              <p className="text-sm text-slate-600">Number of generation attempts</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-slate-900 mb-2">Common Issues</h3>
              <p className="text-sm text-slate-600">Documented failure patterns</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-slate-900 mb-2">Optimal Settings</h3>
              <p className="text-sm text-slate-600">Recommended parameters</p>
            </div>
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">💬</span>
            <h2 className="text-3xl font-bold text-slate-900">Join Our Community</h2>
          </div>
          
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            AISora2Video is more than a prompt library—it's a community of AI video creators. We encourage users to:
          </p>
          
          <ul className="space-y-3 text-slate-600">
            <li className="flex gap-3">
              <span>•</span>
              <span>Share your generation results and experiences</span>
            </li>
            <li className="flex gap-3">
              <span>•</span>
              <span>Suggest improvements to existing prompts</span>
            </li>
            <li className="flex gap-3">
              <span>•</span>
              <span>Request prompts for new use cases</span>
            </li>
            <li className="flex gap-3">
              <span>•</span>
              <span>Connect with other creators</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gradient-to-br from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Questions or Feedback?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            We'd love to hear from you. Reach out to discuss partnerships, suggest features, or just say hello.
          </p>
          <a
            href="mailto:contact@aisora2video.org"
            className="inline-flex items-center bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors shadow-xl"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  )
}
