"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, Clock, CheckCircle, XCircle, ArrowRight, Filter, Search, ChevronLeft, ChevronRight, Zap, Globe, Server, AlertTriangle } from "lucide-react";

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    fetch("http://localhost:8085/events")
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, []);

  const getMethodColor = (method) => {
    const colors = {
      GET: "from-blue-500 to-cyan-500",
      POST: "from-green-500 to-emerald-500",
      PUT: "from-yellow-500 to-orange-500",
      DELETE: "from-red-500 to-pink-500",
      PATCH: "from-purple-500 to-indigo-500"
    };
    return colors[method] || "from-gray-500 to-slate-500";
  };

  const getStatusIcon = (status) => {
    if (status >= 200 && status < 300) return <CheckCircle className="w-5 h-5" />;
    if (status >= 400) return <XCircle className="w-5 h-5" />;
    return <AlertTriangle className="w-5 h-5" />;
  };

  const filteredEvents = events.filter((ev) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "success" && ev.status >= 200 && ev.status < 300) ||
      (filter === "error" && (ev.status < 200 || ev.status >= 400));
    
    const matchesSearch = ev.url.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentEvents = filteredEvents.slice(startIndex, endIndex);

  const successCount = events.filter((ev) => ev.status >= 200 && ev.status < 300).length;
  const errorCount = events.filter((ev) => ev.status < 200 || ev.status >= 400).length;

  useEffect(() => {
    setCurrentPage(1);
  }, [filter, searchTerm]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-40">
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto p-4 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg blur opacity-75"></div>
              <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white">
              Event Monitor
            </h1>
          </div>
          <p className="text-purple-200 ml-0 md:ml-14 text-sm md:text-base">Real-time HTTP event tracking & analytics</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition"></div>
            <div className="relative bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400 font-medium mb-1">Total Events</p>
                  <p className="text-4xl font-bold text-white">{events.length}</p>
                </div>
                <div className="bg-gradient-to-br from-indigo-500 to-purple-500 p-3 rounded-xl">
                  <Activity className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition"></div>
            <div className="relative bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400 font-medium mb-1">Successful</p>
                  <p className="text-4xl font-bold text-green-400">{successCount}</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition"></div>
            <div className="relative bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400 font-medium mb-1">Errors</p>
                  <p className="text-4xl font-bold text-red-400">{errorCount}</p>
                </div>
                <div className="bg-gradient-to-br from-red-500 to-pink-500 p-3 rounded-xl">
                  <XCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-4 md:p-6 border border-slate-700/50 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by URL..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              />
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              <button
                onClick={() => setFilter("all")}
                className={`px-6 py-3 rounded-xl font-medium transition whitespace-nowrap ${
                  filter === "all"
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50"
                    : "bg-slate-700/50 text-slate-300 hover:bg-slate-700"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter("success")}
                className={`px-6 py-3 rounded-xl font-medium transition whitespace-nowrap ${
                  filter === "success"
                    ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg shadow-green-500/50"
                    : "bg-slate-700/50 text-slate-300 hover:bg-slate-700"
                }`}
              >
                Success
              </button>
              <button
                onClick={() => setFilter("error")}
                className={`px-6 py-3 rounded-xl font-medium transition whitespace-nowrap ${
                  filter === "error"
                    ? "bg-gradient-to-r from-red-600 to-pink-600 text-white shadow-lg shadow-red-500/50"
                    : "bg-slate-700/50 text-slate-300 hover:bg-slate-700"
                }`}
              >
                Errors
              </button>
            </div>
          </div>
        </div>

        {/* Events List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {currentEvents.length === 0 ? (
            <div className="col-span-full bg-slate-800/50 backdrop-blur-xl rounded-2xl p-12 text-center border border-slate-700/50">
              <Server className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-300 text-lg font-medium">No events found</p>
              <p className="text-slate-500 text-sm mt-2">Try adjusting your filters or search term</p>
            </div>
          ) : (
            currentEvents.map((ev, idx) => (
              <Link key={ev.id} href={`/events/${ev.id}`}>
                <div 
                  className="group relative h-full"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  {/* Glow effect on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${getMethodColor(ev.method)} rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>
                  
                  <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-5 h-full hover:border-slate-600 transition-all duration-300 group-hover:scale-[1.02]">
                    {/* Top Bar with Method and Status */}
                    <div className="flex items-center justify-between mb-4">
                      <div className={`relative px-4 py-2 rounded-lg overflow-hidden`}>
                        <div className={`absolute inset-0 bg-gradient-to-r ${getMethodColor(ev.method)} opacity-20`}></div>
                        <span className={`relative text-sm font-bold bg-gradient-to-r ${getMethodColor(ev.method)} bg-clip-text text-transparent`}>
                          {ev.method}
                        </span>
                      </div>
                      
                      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                        ev.status >= 200 && ev.status < 300
                          ? "bg-green-500/20 text-green-400"
                          : "bg-red-500/20 text-red-400"
                      }`}>
                        {getStatusIcon(ev.status)}
                        <span className="font-bold text-sm">{ev.status}</span>
                      </div>
                    </div>

                    {/* URL with Globe Icon */}
                    <div className="flex items-start gap-3 mb-4">
                      <div className="bg-slate-700/50 p-2 rounded-lg flex-shrink-0 mt-1">
                        <Globe className="w-4 h-4 text-purple-400" />
                      </div>
                      <p className="text-slate-200 font-mono text-sm break-all leading-relaxed flex-1">
                        {ev.url}
                      </p>
                    </div>

                    {/* Bottom Info Bar */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Clock className="w-3 h-3" />
                        <span>Just now</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-purple-400 group-hover:text-purple-300 transition">
                        <span className="text-xs font-medium">View Details</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    {/* Decorative corner accent */}
                    <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${getMethodColor(ev.method)} opacity-10 rounded-bl-full`}></div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-4 border border-slate-700/50">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="text-slate-400 text-sm">
                Showing <span className="text-white font-medium">{startIndex + 1}</span> to{" "}
                <span className="text-white font-medium">{Math.min(endIndex, filteredEvents.length)}</span> of{" "}
                <span className="text-white font-medium">{filteredEvents.length}</span> events
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg bg-slate-700/50 text-slate-300 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                    if (
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1)
                    ) {
                      return (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`w-10 h-10 rounded-lg font-medium transition ${
                            currentPage === page
                              ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50"
                              : "bg-slate-700/50 text-slate-300 hover:bg-slate-700"
                          }`}
                        >
                          {page}
                        </button>
                      );
                    } else if (
                      page === currentPage - 2 ||
                      page === currentPage + 2
                    ) {
                      return (
                        <span key={page} className="w-10 h-10 flex items-center justify-center text-slate-500">
                          ...
                        </span>
                      );
                    }
                    return null;
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg bg-slate-700/50 text-slate-300 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}