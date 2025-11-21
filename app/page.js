"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Activity, Zap, Shield, Globe, ArrowRight, Play, Clock, TrendingUp, CheckCircle, AlertCircle, Layers, Terminal } from "lucide-react";

export default function Home() {
  const [stats, setStats] = useState({
    totalEvents: 0,
    successRate: 0,
    avgResponseTime: 0,
    activeMonitors: 0
  });

  useEffect(() => {
    // Simulate fetching stats
    fetch("http://localhost:8085/events")
      .then((res) => res.json())
      .then((data) => {
        const success = data.filter(e => e.status >= 200 && e.status < 300).length;
        setStats({
          totalEvents: data.length,
          successRate: data.length > 0 ? Math.round((success / data.length) * 100) : 0,
          avgResponseTime: 127,
          activeMonitors: 3
        });
      })
      .catch(() => {});
  }, []);

  const features = [
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Real-time Monitoring",
      description: "Track all API requests and responses as they happen in real-time",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/20"
    },
    {
      icon: <Play className="w-6 h-6" />,
      title: "Request Replay",
      description: "Replay any captured request to debug and test your APIs",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/20"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Error Detection",
      description: "Automatically identify and categorize failed requests",
      color: "from-red-500 to-pink-500",
      bgColor: "bg-red-500/20"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Performance Analytics",
      description: "Monitor response times and optimize your API performance",
      color: "from-purple-500 to-indigo-500",
      bgColor: "bg-purple-500/20"
    }
  ];

  const quickActions = [
    {
      title: "View Events",
      description: "Browse all captured events",
      icon: <Layers className="w-5 h-5" />,
      href: "/events",
      color: "from-purple-600 to-pink-600"
    },
    {
      title: "Start Monitoring",
      description: "Begin capturing requests",
      icon: <Activity className="w-5 h-5" />,
      href: "/monitor",
      color: "from-green-600 to-emerald-600"
    },
    {
      title: "Documentation",
      description: "Learn how to use Chronicle",
      icon: <Terminal className="w-5 h-5" />,
      href: "/docs",
      color: "from-blue-600 to-cyan-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900  relative pt-40">

      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
        {/* Hero Section */}
        <div className="text-center mb-16 md:mb-24">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent leading-tight">
            Chronicle UI Dashboard
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto">
            Real-time API Monitoring, Replay & Debugging Tool
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/events">
              <button className="group relative px-8 py-4 rounded-xl font-bold text-lg overflow-hidden w-full sm:w-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 transition-transform group-hover:scale-105"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 blur-lg opacity-50 group-hover:opacity-75 transition"></div>
                <span className="relative text-white flex items-center justify-center gap-2">
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </Link>
            
            <Link href="/docs">
              <button className="px-8 py-4 rounded-xl font-bold text-lg bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 text-white hover:bg-slate-800 transition w-full sm:w-auto">
                View Documentation
              </button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-24">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition"></div>
            <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
              <div className="flex items-center justify-between mb-3">
                <div className="bg-purple-500/20 p-3 rounded-xl">
                  <Activity className="w-6 h-6 text-purple-400" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">{stats.totalEvents}</p>
              <p className="text-sm text-slate-400">Total Events</p>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition"></div>
            <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
              <div className="flex items-center justify-between mb-3">
                <div className="bg-green-500/20 p-3 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                </div>
                <span className="text-xs font-semibold text-green-400 bg-green-500/20 px-2 py-1 rounded">Healthy</span>
              </div>
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">{stats.successRate}%</p>
              <p className="text-sm text-slate-400">Success Rate</p>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition"></div>
            <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
              <div className="flex items-center justify-between mb-3">
                <div className="bg-blue-500/20 p-3 rounded-xl">
                  <Clock className="w-6 h-6 text-blue-400" />
                </div>
                <span className="text-xs font-semibold text-blue-400 bg-blue-500/20 px-2 py-1 rounded">Fast</span>
              </div>
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">{stats.avgResponseTime}ms</p>
              <p className="text-sm text-slate-400">Avg Response</p>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition"></div>
            <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
              <div className="flex items-center justify-between mb-3">
                <div className="bg-orange-500/20 p-3 rounded-xl">
                  <Globe className="w-6 h-6 text-orange-400" />
                </div>
                <span className="text-xs font-semibold text-green-400 bg-green-500/20 px-2 py-1 rounded">Active</span>
              </div>
              <p className="text-3xl md:text-4xl font-bold text-white mb-1">{stats.activeMonitors}</p>
              <p className="text-sm text-slate-400">Active Monitors</p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-16 md:mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Powerful Features</h2>
            <p className="text-slate-400 text-lg">Everything you need to monitor and debug your APIs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="relative group" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-2xl blur opacity-0 group-hover:opacity-30 transition`}></div>
                <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 hover:border-slate-600 transition-all group-hover:scale-[1.02]">
                  <div className={`${feature.bgColor} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                    <div className={`bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}>
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Quick Actions</h2>
            <p className="text-slate-400">Jump right into what you need</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickActions.map((action, idx) => (
              <Link key={idx} href={action.href}>
                <div className="group relative h-full">
                  <div className={`absolute inset-0 bg-gradient-to-r ${action.color} rounded-2xl blur opacity-20 group-hover:opacity-40 transition`}></div>
                  <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 hover:border-slate-600 transition-all group-hover:scale-[1.02] h-full cursor-pointer">
                    <div className={`bg-gradient-to-r ${action.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white`}>
                      {action.icon}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 flex items-center justify-between">
                      {action.title}
                      <ArrowRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                    </h3>
                    <p className="text-slate-400 text-sm">{action.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition"></div>
          <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-slate-700/50 text-center">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">Ready to Start Monitoring?</h2>
            <p className="text-slate-300 mb-8 text-lg max-w-2xl mx-auto">
              Chronicle makes API debugging simple and powerful. Start capturing events now.
            </p>
            <Link href="/events">
              <button className="group relative px-8 py-4 rounded-xl font-bold text-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 transition-transform group-hover:scale-105"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 blur-lg opacity-50 group-hover:opacity-75 transition"></div>
                <span className="relative text-white flex items-center justify-center gap-2">
                  Launch Dashboard
                  <Zap className="w-5 h-5" />
                </span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}