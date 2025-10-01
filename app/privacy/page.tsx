import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - AISora2Video | Data Protection & User Privacy',
  description: 'Learn how AISora2Video protects your privacy and handles your data. Our comprehensive privacy policy covers data collection, usage, and protection measures.',
  keywords: 'privacy policy, data protection, user privacy, AISora2Video, GDPR compliance',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Privacy Policy
          </h1>
          <p className="text-xl text-slate-600">
            Your privacy is important to us at AISora2Video
          </p>
          <p className="text-sm text-slate-500 mt-2">
            Last updated: October 1, 2025
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-soft border border-slate-200 p-8 space-y-8">
          
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              1. Introduction
            </h2>
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-700 leading-relaxed mb-4">
                Welcome to AISora2Video ("we," "our," or "us"). This Privacy Policy explains how we collect, 
                use, disclose, and safeguard your information when you visit our website aisora2video.org 
                (the "Site"). Please read this privacy policy carefully. If you do not agree with the terms 
                of this privacy policy, please do not access the site.
              </p>
              <p className="text-slate-700 leading-relaxed">
                We are committed to protecting your personal information and your right to privacy. This 
                Privacy Policy applies to all information collected through our website and any related 
                services, sales, marketing, or events.
              </p>
            </div>
          </section>

          {/* Information We Collect */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              2. Information We Collect
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  2.1 Information You Provide Directly
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  We may collect information that you voluntarily provide to us when you:
                </p>
                <ul className="list-disc list-inside text-slate-700 mt-2 space-y-1">
                  <li>Contact us through our contact form or email</li>
                  <li>Subscribe to our newsletter or updates</li>
                  <li>Participate in surveys or feedback forms</li>
                  <li>Register for an account (when available)</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  2.2 Information Collected Automatically
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  When you visit our website, we may automatically collect certain information about your 
                  device and usage patterns, including:
                </p>
                <ul className="list-disc list-inside text-slate-700 mt-2 space-y-1">
                  <li>IP address and location data</li>
                  <li>Browser type and version</li>
                  <li>Operating system</li>
                  <li>Pages visited and time spent on pages</li>
                  <li>Referring website information</li>
                  <li>Device identifiers</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Information */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              3. How We Use Your Information
            </h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              We use the information we collect for various purposes, including:
            </p>
            <ul className="list-disc list-inside text-slate-700 space-y-2">
              <li>To provide, operate, and maintain our website and services</li>
              <li>To improve, personalize, and expand our website and services</li>
              <li>To understand and analyze how you use our website</li>
              <li>To develop new products, services, features, and functionality</li>
              <li>To communicate with you, including for customer service and support</li>
              <li>To send you marketing and promotional communications (with your consent)</li>
              <li>To process your transactions and manage your orders</li>
              <li>To find and prevent fraud and abuse</li>
            </ul>
          </section>

          {/* Information Sharing */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              4. Information Sharing and Disclosure
            </h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              We do not sell, trade, or otherwise transfer your personal information to third parties 
              without your consent, except in the following circumstances:
            </p>
            <ul className="list-disc list-inside text-slate-700 space-y-2">
              <li>With service providers who assist us in operating our website and conducting our business</li>
              <li>When required by law or to protect our rights and safety</li>
              <li>In connection with a business transfer, merger, or acquisition</li>
              <li>With your explicit consent for other purposes</li>
            </ul>
          </section>

          {/* Data Security */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              5. Data Security
            </h2>
            <p className="text-slate-700 leading-relaxed">
              We implement appropriate technical and organizational security measures to protect your 
              personal information against unauthorized access, alteration, disclosure, or destruction. 
              However, no method of transmission over the internet or electronic storage is 100% secure, 
              and we cannot guarantee absolute security.
            </p>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              6. Cookies and Tracking Technologies
            </h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              We use cookies and similar tracking technologies to enhance your experience on our website. 
              Cookies are small data files stored on your device that help us:
            </p>
            <ul className="list-disc list-inside text-slate-700 space-y-1">
              <li>Remember your preferences and settings</li>
              <li>Analyze website traffic and usage patterns</li>
              <li>Improve website performance and functionality</li>
              <li>Provide personalized content and advertisements</li>
            </ul>
            <p className="text-slate-700 leading-relaxed mt-4">
              You can control cookie settings through your browser preferences. However, disabling cookies 
              may affect the functionality of our website.
            </p>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              7. Your Privacy Rights
            </h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              Depending on your location, you may have certain rights regarding your personal information:
            </p>
            <ul className="list-disc list-inside text-slate-700 space-y-2">
              <li>Right to access your personal information</li>
              <li>Right to correct inaccurate or incomplete information</li>
              <li>Right to delete your personal information</li>
              <li>Right to restrict or object to processing</li>
              <li>Right to data portability</li>
              <li>Right to withdraw consent</li>
            </ul>
            <p className="text-slate-700 leading-relaxed mt-4">
              To exercise these rights, please contact us using the information provided in the 
              "Contact Us" section below.
            </p>
          </section>

          {/* Third-Party Links */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              8. Third-Party Links
            </h2>
            <p className="text-slate-700 leading-relaxed">
              Our website may contain links to third-party websites. We are not responsible for the 
              privacy practices or content of these external sites. We encourage you to review the 
              privacy policies of any third-party sites you visit.
            </p>
          </section>

          {/* Children's Privacy */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              9. Children's Privacy
            </h2>
            <p className="text-slate-700 leading-relaxed">
              Our services are not intended for children under 13 years of age. We do not knowingly 
              collect personal information from children under 13. If you are a parent or guardian and 
              believe your child has provided us with personal information, please contact us so we can 
              delete such information.
            </p>
          </section>

          {/* Changes to Privacy Policy */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              10. Changes to This Privacy Policy
            </h2>
            <p className="text-slate-700 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any changes by 
              posting the new Privacy Policy on this page and updating the "Last updated" date. You are 
              advised to review this Privacy Policy periodically for any changes.
            </p>
          </section>

          {/* Contact Information */}
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">
              11. Contact Us
            </h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              If you have any questions about this Privacy Policy or our privacy practices, please 
              contact us:
            </p>
            <div className="bg-slate-50 rounded-lg p-6">
              <div className="space-y-2">
                <p className="text-slate-700">
                  <strong>Email:</strong> privacy@aisora2video.org
                </p>
                <p className="text-slate-700">
                  <strong>Website:</strong> aisora2video.org
                </p>
                <p className="text-slate-700">
                  <strong>Response Time:</strong> We aim to respond to all privacy inquiries within 48 hours
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
