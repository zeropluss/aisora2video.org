import React from 'react'
import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="text-2xl font-bold text-slate-900">
                AI<span className="text-primary-600">Sora2Video</span>
              </span>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed max-w-md">
              Your trusted source for battle-tested Sora prompts. Every template is professionally crafted 
              and validated through extensive testing to guarantee an 80%+ success rate.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/prompts" className="text-slate-600 hover:text-primary-600 text-sm transition-colors">
                  Prompt Library
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-600 hover:text-primary-600 text-sm transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/guide" className="text-slate-600 hover:text-primary-600 text-sm transition-colors">
                  Usage Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="mailto:contact@aisora2video.org" className="text-slate-600 hover:text-primary-600 text-sm transition-colors">
                  contact@aisora2video.org
                </a>
              </li>
              <li>
                <span className="text-slate-600 text-sm">
                  aisora2video.org
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-500 text-sm">
              © {currentYear} AISora2Video. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-slate-500 hover:text-primary-600 text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-slate-500 hover:text-primary-600 text-sm transition-colors">
                Terms of Service
              </Link>
              <a
                href="https://crystalupscaler.com/"
                target="_blank"
                rel="nofollow"
                className="text-slate-500 hover:text-primary-600 text-sm transition-colors"
              >
                Crystal Upscaler
              </a>
            </div>
          </div>
        </div>
      </div>
    <p>
      <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
    </p>
    </footer>
  )
}
