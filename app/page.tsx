'use client';

import {
  Cube,
  Zap,
  Brain,
  Lock,
  Users,
  BarChart3,
  Sparkles,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-900 overflow-x-hidden">
      {/* Floating Glass Navbar */}
      <nav className="fixed top-4 left-4 right-4 z-50 glass rounded-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative w-8 h-8">
                <Cube className="w-8 h-8 text-primary animate-float" strokeWidth={2} />
              </div>
              <span className="text-xl font-bold">SevenSidedCube</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors duration-150 cursor-pointer">Features</a>
              <a href="#proof" className="text-gray-300 hover:text-white transition-colors duration-150 cursor-pointer">Customers</a>
              <a href="#cta" className="text-gray-300 hover:text-white transition-colors duration-150 cursor-pointer">Pricing</a>
            </div>

            <div className="flex items-center gap-4">
              <button className="hidden sm:block text-gray-300 hover:text-white transition-colors duration-150 cursor-pointer">
                Sign In
              </button>
              <button className="hidden sm:block bg-accent text-white px-6 py-2.5 rounded-lg hover:bg-accent/90 transition-colors duration-150 cursor-pointer font-semibold animate-glow-pulse">
                Start Free
              </button>
              <button
                className="md:hidden text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-white/10">
              <div className="flex flex-col gap-4">
                <a href="#features" className="text-gray-300 hover:text-white transition-colors duration-150 cursor-pointer">Features</a>
                <a href="#proof" className="text-gray-300 hover:text-white transition-colors duration-150 cursor-pointer">Customers</a>
                <a href="#cta" className="text-gray-300 hover:text-white transition-colors duration-150 cursor-pointer">Pricing</a>
                <button className="text-gray-300 hover:text-white transition-colors duration-150 cursor-pointer text-left">
                  Sign In
                </button>
                <button className="bg-accent text-white px-6 py-2.5 rounded-lg hover:bg-accent/90 transition-colors duration-150 cursor-pointer font-semibold text-left">
                  Start Free
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section with 3D Geometric Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* 3D Geometric Background */}
        <div className="absolute inset-0 perspective-1000">
          <div className="absolute top-20 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px] animate-float" />
          <div className="absolute top-40 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-accent/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />

          {/* Geometric Shapes */}
          <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-primary/20 rotate-45 animate-float" />
          <div className="absolute top-1/3 right-1/3 w-24 h-24 border border-secondary/20 rounded-full animate-float" style={{ animationDelay: '1.5s' }} />
          <div className="absolute bottom-1/3 right-1/4 w-40 h-40 border border-accent/20 transform-3d animate-float" style={{ animationDelay: '0.5s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="inline-block glass px-4 py-2 rounded-full text-sm font-semibold mb-8">
            <span className="text-gradient">Introducing Dimension-Shifting Technology</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight">
            Dimension-Shifting
            <br />
            <span className="text-gradient">Productivity</span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Experience productivity across seven dimensions. Transform your workflow with AI-powered tools that adapt to your reality.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group bg-accent text-white px-8 py-4 rounded-xl hover:bg-accent/90 transition-all duration-150 cursor-pointer font-bold text-lg flex items-center gap-2 animate-glow-pulse">
              Start Free Trial
              <ArrowRight className="group-hover:translate-x-1 transition-transform duration-150" size={20} />
            </button>
            <button className="glass glass-hover px-8 py-4 rounded-xl cursor-pointer font-bold text-lg">
              Watch Demo
            </button>
          </div>

          <div className="mt-16 flex flex-wrap justify-center items-center gap-12 text-sm">
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient">10K+</div>
              <div className="text-gray-500 mt-1">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient">99.9%</div>
              <div className="text-gray-500 mt-1">Uptime SLA</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gradient">7</div>
              <div className="text-gray-500 mt-1">Dimensions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid Features - 3x3 Grid with 7 Features */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              Seven Dimensions of <span className="text-gradient">Power</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Each side of the cube unlocks a new dimension of productivity
            </p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
            {/* Feature 1 - Large Card (spans 2 columns on large screens) */}
            <div className="lg:col-span-2 glass glow-card glass-hover rounded-2xl p-8 cursor-pointer group">
              <div className="flex flex-col h-full">
                <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-150">
                  <Zap className="w-7 h-7 text-primary" strokeWidth={2} />
                </div>
                <h3 className="text-2xl font-bold mb-3">Lightning Speed</h3>
                <p className="text-gray-400 leading-relaxed mb-6 flex-grow">
                  Process tasks 10x faster with our quantum-inspired algorithms. Real-time collaboration that feels instant.
                </p>
                <div className="glass rounded-xl p-4 border border-primary/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Performance</span>
                    <span className="text-accent font-bold">+1,247%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2">
                    <div className="bg-accent h-2 rounded-full" style={{ width: '94%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="glass glow-card glass-hover rounded-2xl p-8 cursor-pointer group">
              <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-150">
                <Brain className="w-7 h-7 text-secondary" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold mb-3">AI Brain</h3>
              <p className="text-gray-400 leading-relaxed">
                Intelligent automation that learns your patterns and predicts your needs.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass glow-card glass-hover rounded-2xl p-8 cursor-pointer group">
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-150">
                <Lock className="w-7 h-7 text-accent" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Quantum Security</h3>
              <p className="text-gray-400 leading-relaxed">
                Military-grade encryption meets quantum-resistant algorithms.
              </p>
            </div>

            {/* Feature 4 - Large Card (spans 2 columns on large screens) */}
            <div className="lg:col-span-2 glass glow-card glass-hover rounded-2xl p-8 cursor-pointer group">
              <div className="flex flex-col h-full">
                <div className="w-14 h-14 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-150">
                  <Users className="w-7 h-7 text-purple-400" strokeWidth={2} />
                </div>
                <h3 className="text-2xl font-bold mb-3">Team Synergy</h3>
                <p className="text-gray-400 leading-relaxed mb-6 flex-grow">
                  Collaborate seamlessly across dimensions. Share context, not just files.
                </p>
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary border-2 border-dark-900" />
                  ))}
                  <div className="w-10 h-10 rounded-full bg-white/10 border-2 border-dark-900 flex items-center justify-center text-xs font-bold">
                    +20
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="glass glow-card glass-hover rounded-2xl p-8 cursor-pointer group">
              <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-150">
                <BarChart3 className="w-7 h-7 text-blue-400" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Analytics++</h3>
              <p className="text-gray-400 leading-relaxed">
                Predictive insights that show you the future, not just the past.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="glass glow-card glass-hover rounded-2xl p-8 cursor-pointer group">
              <div className="w-14 h-14 bg-pink-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-150">
                <Sparkles className="w-7 h-7 text-pink-400" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Magic Workflows</h3>
              <p className="text-gray-400 leading-relaxed">
                Automate the impossible with AI-powered workflow generation.
              </p>
            </div>

            {/* Feature 7 */}
            <div className="glass glow-card glass-hover rounded-2xl p-8 cursor-pointer group">
              <div className="w-14 h-14 bg-orange-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-150">
                <Cube className="w-7 h-7 text-orange-400" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Infinite Scale</h3>
              <p className="text-gray-400 leading-relaxed">
                From 1 to 1 million users. Scale without limits or lag.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Marquee */}
      <section id="proof" className="py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-gray-400 mb-8 font-semibold">
            Trusted by industry leaders
          </p>

          {/* Marquee Animation */}
          <div className="relative">
            <div className="flex gap-12 animate-marquee">
              {/* Using text as placeholders for Simple Icons logos */}
              {['Vercel', 'Next.js', 'React', 'TypeScript', 'Tailwind', 'Node.js', 'GitHub', 'Stripe'].map((company, i) => (
                <div key={i} className="flex-shrink-0 text-2xl font-bold text-gray-500 hover:text-gray-300 transition-colors duration-150">
                  {company}
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {['Vercel', 'Next.js', 'React', 'TypeScript', 'Tailwind', 'Node.js', 'GitHub', 'Stripe'].map((company, i) => (
                <div key={`dup-${i}`} className="flex-shrink-0 text-2xl font-bold text-gray-500 hover:text-gray-300 transition-colors duration-150">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="glass glow-card rounded-3xl p-12 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Ready to Shift Your <span className="text-gradient">Reality?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join 10,000+ teams already operating in multiple dimensions. Start your free trial today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <button className="group bg-accent text-white px-10 py-5 rounded-xl hover:bg-accent/90 transition-all duration-150 cursor-pointer font-bold text-lg flex items-center gap-2 animate-glow-pulse">
                Start Free Trial
                <ArrowRight className="group-hover:translate-x-1 transition-transform duration-150" size={20} />
              </button>
              <button className="glass glass-hover px-10 py-5 rounded-xl cursor-pointer font-bold text-lg">
                Book a Demo
              </button>
            </div>

            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-accent text-xs">✓</span>
                </div>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-accent text-xs">✓</span>
                </div>
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-accent text-xs">✓</span>
                </div>
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="font-bold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">Press</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">Status</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">GDPR</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-150 cursor-pointer">Compliance</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Cube className="w-6 h-6 text-primary" strokeWidth={2} />
              <span className="font-bold">SevenSidedCube</span>
            </div>
            <p className="text-gray-500 text-sm">
              © 2026 SevenSidedCube. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
