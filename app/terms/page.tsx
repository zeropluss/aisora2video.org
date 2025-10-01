import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service - AISora2Video | User Agreement & Terms',
  description: 'Read the Terms of Service for AISora2Video. Understand your rights and responsibilities when using our Sora prompt database and services.',
  keywords: 'terms of service, user agreement, AISora2Video, terms and conditions, legal terms',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Terms of Service
          </h1>
          <p className="text-xl text-slate-600">
            Please read these terms carefully before using AISora2Video
          </p>
          <p className="text-sm text-slate-500 mt-2">
            Last updated: October 1, 2025
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-soft border border-slate-200 p-8 space-y-8">
          
          {/* Agreement */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              1. Agreement to Terms
            </h2>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-700 leading-relaxed mb-4">
                By accessing and using AISora2Video ("the Service"), you accept and agree to be bound by 
                the terms and provision of this agreement. If you do not agree to abide by the above, 
                please do not use this service.
              </p>
              <p className="text-slate-700 leading-relaxed">
                These Terms of Service ("Terms") govern your use of our website located at aisora2video.org 
                (the "Service") operated by AISora2Video ("us", "we", or "our").
              </p>
            </div>
          </section>

          {/* Description of Service */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              2. Description of Service
            </h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              AISora2Video is a comprehensive database of Sora AI video generation prompts. Our service 
              provides:
            </p>
            <ul className="list-disc list-inside text-slate-700 space-y-2">
              <li>Curated collection of tested and verified Sora prompts</li>
              <li>Detailed prompt structures and optimization guidelines</li>
              <li>Success rate data and testing information</li>
              <li>Industry-specific prompt categories and templates</li>
              <li>Educational resources and usage guides</li>
              <li>Community features and user-generated content (when available)</li>
            </ul>
          </section>

          {/* User Responsibilities */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              3. User Responsibilities and Conduct
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  3.1 Acceptable Use
                </h3>
                <p className="text-slate-700 leading-relaxed mb-2">
                  You agree to use the Service only for lawful purposes and in accordance with these Terms. 
                  You agree not to:
                </p>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>Use the Service for any illegal or unauthorized purpose</li>
                  <li>Violate any laws in your jurisdiction</li>
                  <li>Transmit any harmful, threatening, or offensive content</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Interfere with or disrupt the Service or servers</li>
                  <li>Use automated systems to access the Service without permission</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  3.2 Content Usage
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  When using our prompts and content, you agree to:
                </p>
                <ul className="list-disc list-inside text-slate-700 mt-2 space-y-1">
                  <li>Respect intellectual property rights</li>
                  <li>Use prompts responsibly and ethically</li>
                  <li>Not create harmful, illegal, or inappropriate content</li>
                  <li>Comply with OpenAI's usage policies and guidelines</li>
                  <li>Attribute our service when appropriate</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              4. Intellectual Property Rights
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  4.1 Our Content
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  The Service and its original content, features, and functionality are and will remain 
                  the exclusive property of AISora2Video and its licensors. The Service is protected by 
                  copyright, trademark, and other laws.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  4.2 User-Generated Content
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  You retain ownership of any content you create using our prompts. However, by using 
                  our Service, you grant us a non-exclusive, royalty-free license to use, display, and 
                  distribute your content for promotional and educational purposes.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  4.3 Third-Party Content
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  Our Service may contain links to third-party websites or services. We are not responsible 
                  for the content, privacy policies, or practices of any third-party websites or services.
                </p>
              </div>
            </div>
          </section>

          {/* Service Availability */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              5. Service Availability and Modifications
            </h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              We strive to provide continuous service availability, but we cannot guarantee that the 
              Service will be available at all times. We reserve the right to:
            </p>
            <ul className="list-disc list-inside text-slate-700 space-y-2">
              <li>Modify or discontinue the Service with or without notice</li>
              <li>Update content, features, and functionality</li>
              <li>Perform maintenance and updates</li>
              <li>Suspend access for violations of these Terms</li>
              <li>Change pricing or service offerings</li>
            </ul>
          </section>

          {/* Disclaimers */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              6. Disclaimers and Limitations
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  6.1 No Warranties
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  The Service is provided on an "AS IS" and "AS AVAILABLE" basis. We make no warranties, 
                  expressed or implied, regarding the Service, including but not limited to warranties of 
                  merchantability, fitness for a particular purpose, or non-infringement.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  6.2 Limitation of Liability
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  In no event shall AISora2Video be liable for any indirect, incidental, special, 
                  consequential, or punitive damages, including without limitation, loss of profits, 
                  data, use, goodwill, or other intangible losses, resulting from your use of the Service.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  6.3 Prompt Effectiveness
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  While we provide success rate data and testing information, we cannot guarantee the 
                  effectiveness of any prompt in generating desired results. AI video generation results 
                  may vary based on numerous factors beyond our control.
                </p>
              </div>
            </div>
          </section>

          {/* Indemnification */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              7. Indemnification
            </h2>
            <p className="text-slate-700 leading-relaxed">
              You agree to defend, indemnify, and hold harmless AISora2Video and its officers, directors, 
              employees, and agents from and against any claims, damages, obligations, losses, liabilities, 
              costs, or debt, and expenses (including attorney's fees) resulting from or arising out of 
              your use of the Service or violation of these Terms.
            </p>
          </section>

          {/* Termination */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              8. Termination
            </h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              We may terminate or suspend your access to the Service immediately, without prior notice 
              or liability, for any reason whatsoever, including without limitation if you breach the Terms.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Upon termination, your right to use the Service will cease immediately. All provisions of 
              the Terms which by their nature should survive termination shall survive termination.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              9. Governing Law and Dispute Resolution
            </h2>
            <p className="text-slate-700 leading-relaxed">
              These Terms shall be interpreted and governed by the laws of the jurisdiction in which 
              AISora2Video operates, without regard to its conflict of law provisions. Any disputes 
              arising from these Terms or your use of the Service shall be resolved through binding 
              arbitration or in the courts of competent jurisdiction.
            </p>
          </section>

          {/* Changes to Terms */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              10. Changes to Terms
            </h2>
            <p className="text-slate-700 leading-relaxed">
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
              If a revision is material, we will try to provide at least 30 days notice prior to any new 
              terms taking effect. Your continued use of the Service after any such changes constitutes 
              your acceptance of the new Terms.
            </p>
          </section>

          {/* Contact Information */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              11. Contact Information
            </h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="bg-slate-50 rounded-lg p-6">
              <div className="space-y-2">
                <p className="text-slate-700">
                  <strong>Email:</strong> legal@aisora2video.org
                </p>
                <p className="text-slate-700">
                  <strong>Website:</strong> aisora2video.org
                </p>
                <p className="text-slate-700">
                  <strong>Response Time:</strong> We aim to respond to all legal inquiries within 72 hours
                </p>
              </div>
            </div>
          </section>

          {/* Acknowledgment */}
          <section className="bg-primary-50 border border-primary-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-primary-900 mb-2">
              Acknowledgment
            </h3>
            <p className="text-primary-800">
              By using our Service, you acknowledge that you have read and understood these Terms of 
              Service and agree to be bound by them. If you do not agree to these terms, please do not 
              use our Service.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
