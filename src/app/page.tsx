'use client';

import Link from 'next/link';
import { Truck, Shield, BarChart3, Zap, Cpu, ArrowRight, Play } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden font-inter">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-corporate-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-accent-green/5 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-corporate-blue rounded-lg flex items-center justify-center">
            <Truck className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">FleetFlow AI</span>
        </div>
        <div className="flex items-center space-x-8">
          <a href="#features" className="text-slate-300 hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="text-slate-300 hover:text-white transition-colors">Pricing</a>
          <a href="#contact" className="text-slate-300 hover:text-white transition-colors">Contact</a>
          <Link href="/login" className="px-4 py-2 bg-corporate-blue text-white rounded-lg hover:bg-corporate-blue/90 transition-colors">
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 px-8 py-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                Intelligent Fleet Control.
                <span className="text-corporate-blue"> Powered by AI.</span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed max-w-lg">
                Replace manual logbooks with AI-driven fleet management. Optimize routes, ensure driver safety, and track costs in real-time from a centralized command center.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/dashboard" className="inline-flex items-center justify-center px-8 py-4 bg-corporate-blue text-white rounded-xl font-semibold hover:bg-corporate-blue/90 transition-all duration-200 shadow-lg hover:shadow-xl group">
                Launch Dashboard
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/fleet" className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-glass text-white rounded-xl font-semibold hover:bg-white/20 transition-all duration-200 border border-white/20">
                <Play className="w-5 h-5 mr-2" />
                View Live Map
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-8 pt-8 border-t border-slate-700">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-sm text-slate-400">Active Vehicles</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">98.5%</div>
                <div className="text-sm text-slate-400">On-Time Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">₹2.5L</div>
                <div className="text-sm text-slate-400">Cost Saved</div>
              </div>
            </div>
          </div>

          {/* Right Content - Realistic 3D Visualization */}
          <div className="relative">
            <div className="relative w-full h-96 lg:h-[500px]">
              {/* Realistic Truck Model */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  {/* Truck Body */}
                  <div className="relative w-48 h-24 bg-gradient-to-b from-slate-600 to-slate-700 rounded-lg shadow-2xl">
                    <div className="absolute top-2 left-2 w-16 h-6 bg-slate-800 rounded"></div>
                    <div className="absolute top-8 left-2 w-32 h-4 bg-slate-800 rounded"></div>
                    {/* Wheels */}
                    <div className="absolute -bottom-3 left-4 w-6 h-6 bg-slate-800 rounded-full border-2 border-slate-600"></div>
                    <div className="absolute -bottom-3 right-4 w-6 h-6 bg-slate-800 rounded-full border-2 border-slate-600"></div>
                    <div className="absolute -bottom-3 left-20 w-6 h-6 bg-slate-800 rounded-full border-2 border-slate-600"></div>
                    <div className="absolute -bottom-3 right-20 w-6 h-6 bg-slate-800 rounded-full border-2 border-slate-600"></div>
                  </div>

                  {/* Subtle Glow Effect */}
                  <div className="absolute -inset-2 bg-corporate-blue/10 rounded-xl blur-sm"></div>
                </div>
              </div>

              {/* Realistic Route Visualization */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                <defs>
                  <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="transparent" />
                    <stop offset="30%" stopColor="#2b6cb0" stopOpacity="0.6" />
                    <stop offset="70%" stopColor="#2b6cb0" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
                <path
                  d="M50,250 Q120,200 200,220 T350,240"
                  stroke="url(#routeGradient)"
                  strokeWidth="2"
                  fill="none"
                  opacity="0.8"
                />
                {/* Route Markers */}
                <circle cx="200" cy="220" r="3" fill="#2b6cb0" opacity="0.8" />
                <circle cx="250" cy="230" r="2" fill="#38a169" opacity="0.8" />
              </svg>

              {/* Professional KPI Card */}
              <div className="absolute top-8 right-8 bg-white/95 backdrop-blur-glass rounded-xl p-4 shadow-lg border border-slate-200">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-accent-green rounded-full"></div>
                  <span className="text-sm font-medium text-slate-700">Live Status</span>
                </div>
                <div className="text-lg font-bold text-slate-900">Fleet Operational</div>
                <div className="text-sm text-slate-600">245/250 Vehicles Active</div>
                <div className="w-full bg-slate-200 rounded-full h-1.5 mt-3">
                  <div className="bg-accent-green h-1.5 rounded-full" style={{width: '98%'}}></div>
                </div>
              </div>

              {/* Route Legend */}
              <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-glass rounded-lg p-3 shadow-lg border border-slate-200">
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-3 h-3 bg-corporate-blue rounded-full"></div>
                  <span className="text-slate-700">Active Route</span>
                </div>
                <div className="flex items-center space-x-2 text-sm mt-1">
                  <div className="w-3 h-3 bg-accent-green rounded-full"></div>
                  <span className="text-slate-700">Completed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="relative z-10 px-8 py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Enterprise-Grade Fleet Management
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive solution for vehicle lifecycle management, driver safety, and operational efficiency.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow duration-200">
              <Shield className="w-12 h-12 text-accent-green mb-6" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Driver Safety First</h3>
              <p className="text-slate-600">Real-time monitoring and AI-powered safety alerts to protect your most valuable asset.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow duration-200">
              <Truck className="w-12 h-12 text-corporate-blue mb-6" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Live Fleet Tracking</h3>
              <p className="text-slate-600">GPS-enabled vehicle tracking with predictive maintenance and route optimization.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow duration-200">
              <BarChart3 className="w-12 h-12 text-slate-700 mb-6" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Financial Intelligence</h3>
              <p className="text-slate-600">Detailed cost analysis, ROI tracking, and automated expense management.</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative z-10 px-8 py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Fleet Operations?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join leading enterprises using FleetFlow AI for modern fleet management.
          </p>
          <Link href="/register" className="inline-flex items-center justify-center px-8 py-4 bg-corporate-blue text-white rounded-xl font-semibold hover:bg-corporate-blue/90 transition-all duration-200 shadow-lg hover:shadow-xl">
            Start Free Trial
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
