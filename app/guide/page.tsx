export default function GuidePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-center">
            Usage Guide
          </h1>
          <p className="text-xl text-slate-600 text-center max-w-3xl mx-auto">
            Get started with AISora2Video and master Sora prompt techniques
          </p>
        </div>
      </section>

      {/* Quick Start Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary-50 to-white rounded-2xl p-8 mb-12">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">🚀</span>
              <h2 className="text-3xl font-bold text-slate-900">Quick Start</h2>
            </div>
            
            <div className="space-y-8">
              {/* Step 1 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Browse the Prompt Library</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Visit the prompt library and browse by category or search to find prompt templates that suit your needs.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Review Details and Test Data</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Click on a prompt to view detailed information including success rate, test count, and best parameter settings. Select prompts with high success rates for optimal results.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Copy the Prompt</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Click the "Copy Prompt" button to copy the entire prompt to your clipboard. You can use it directly in Sora or make minor adjustments as needed.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    4
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Generate in Sora</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Paste the prompt into Sora, use the recommended parameter settings, and start generating high-quality AI video content.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">💡</span>
            <h2 className="text-3xl font-bold text-slate-900">Pro Tips</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-3">
                Start with High Success Rates
              </h3>
              <p className="text-slate-600">
                Choose prompts with 85%+ success rates for your first attempts. Once familiar with the process, explore more creative options.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-3">
                Adjust for Your Needs
              </h3>
              <p className="text-slate-600">
                Our prompts are templates. Feel free to modify specific details (colors, objects, scenes) while keeping the core structure intact.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-3">
                Follow Parameter Guidelines
              </h3>
              <p className="text-slate-600">
                Each prompt includes tested parameter recommendations. Following these settings significantly improves your success rate.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900 mb-3">
                Experiment and Iterate
              </h3>
              <p className="text-slate-600">
                Don't be afraid to generate multiple variations. Small tweaks can lead to dramatically different and sometimes better results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Best Practices */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">⭐</span>
            <h2 className="text-3xl font-bold text-slate-900">Best Practices</h2>
          </div>

          <div className="space-y-6">
            <div className="border-l-4 border-primary-600 pl-6 py-2">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Be Specific with Details
              </h3>
              <p className="text-slate-600">
                The more specific your prompt, the better the results. Include details about lighting, camera angles, movement, and atmosphere.
              </p>
            </div>

            <div className="border-l-4 border-primary-600 pl-6 py-2">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Use Structured Format
              </h3>
              <p className="text-slate-600">
                Our prompts follow a proven structure: subject, action, setting, style, and technical details. This format works best with Sora's AI.
              </p>
            </div>

            <div className="border-l-4 border-primary-600 pl-6 py-2">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Consider Video Length
              </h3>
              <p className="text-slate-600">
                Shorter videos (5-10 seconds) generally have higher success rates. For longer sequences, consider breaking them into multiple prompts.
              </p>
            </div>

            <div className="border-l-4 border-primary-600 pl-6 py-2">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Review Test Results
              </h3>
              <p className="text-slate-600">
                Each prompt includes test data showing what worked. Pay attention to the notes and recommendations from successful generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-3xl">❓</span>
            <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            <details className="bg-white rounded-xl p-6 shadow-sm">
              <summary className="text-lg font-semibold text-slate-900 cursor-pointer">
                Can I use these prompts commercially?
              </summary>
              <p className="mt-4 text-slate-600">
                Yes! All prompts on AISora2Video are free to use for both personal and commercial projects. The generated videos are yours to use as you wish.
              </p>
            </details>

            <details className="bg-white rounded-xl p-6 shadow-sm">
              <summary className="text-lg font-semibold text-slate-900 cursor-pointer">
                What does the success rate mean?
              </summary>
              <p className="mt-4 text-slate-600">
                The success rate indicates how often a prompt generates satisfactory results in our tests. A prompt with 90% success rate produced good results in 9 out of 10 attempts.
              </p>
            </details>

            <details className="bg-white rounded-xl p-6 shadow-sm">
              <summary className="text-lg font-semibold text-slate-900 cursor-pointer">
                Can I modify the prompts?
              </summary>
              <p className="mt-4 text-slate-600">
                Absolutely! Our prompts are templates meant to be customized. Feel free to adjust any details to match your specific needs while maintaining the overall structure.
              </p>
            </details>

            <details className="bg-white rounded-xl p-6 shadow-sm">
              <summary className="text-lg font-semibold text-slate-900 cursor-pointer">
                Why aren't my results matching the examples?
              </summary>
              <p className="mt-4 text-slate-600">
                AI generation has inherent randomness. Even with identical prompts, results can vary. Try generating multiple times, ensure you're using the recommended parameters, and consider minor prompt adjustments.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Start Creating?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Browse our extensive prompt library and start generating amazing Sora videos today
          </p>
          <a
            href="/prompts"
            className="inline-flex items-center bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors shadow-xl"
          >
            Explore Prompts →
          </a>
        </div>
      </section>
    </div>
  )
}
