"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  Globe,
  Clock,
  Zap,
  Activity,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Play,
  Copy,
  Check,
} from "lucide-react";

export default function EventDetails() {
  const pathname = usePathname();
  const id = pathname.split("/").pop();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    fetch(`http://localhost:8085/events/${id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setEvent(data);
        setLoading(false);
      })
      .catch(() => {
        setEvent(null);
        setLoading(false);
      });
  }, [id]);

  const getMethodColor = (method) => {
    const colors = {
      GET: "from-blue-500 to-cyan-500",
      POST: "from-green-500 to-emerald-500",
      PUT: "from-yellow-500 to-orange-500",
      DELETE: "from-red-500 to-pink-500",
      PATCH: "from-purple-500 to-indigo-500",
    };
    return colors[method] || "from-gray-500 to-slate-500";
  };

  const getStatusIcon = (status) => {
    if (status >= 200 && status < 300) return <CheckCircle className="w-6 h-6" />;
    if (status >= 400) return <XCircle className="w-6 h-6" />;
    return <AlertTriangle className="w-6 h-6" />;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading)
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        Loading…
      </div>
    );

  if (!event)
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        Event Not Found
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-40 p-6">
      <div className="max-w-6xl mx-auto">

        {/* BACK BUTTON */}
        <button
          onClick={() => window.history.back()}
          className="mb-6 flex items-center gap-2 text-slate-300 hover:text-white transition"
        >
          <ArrowLeft className="w-5 h-5" /> Back
        </button>

        {/* HEADER CARD */}
        <div className="relative mb-6">
          <div
            className={`absolute inset-0 bg-gradient-to-r ${getMethodColor(
              event.method
            )} rounded-3xl blur-xl opacity-30`}
          ></div>

          <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-8">
            <div className="flex items-center justify-between flex-wrap gap-3">

              <div className="flex items-center gap-4">
                <Activity
                  className={`w-10 h-10 bg-gradient-to-r ${getMethodColor(
                    event.method
                  )} bg-clip-text text-transparent`}
                />
                <div>
                  <h1 className="text-3xl font-bold text-white">
                    Event Details
                  </h1>
                  <p className="text-slate-400 text-sm">ID: {event.id}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">

                {/* METHOD */}
                <div className="px-5 py-3 rounded-xl bg-slate-700/30 border border-slate-600/40">
                  <span
                    className={`text-lg font-bold bg-gradient-to-r ${getMethodColor(
                      event.method
                    )} bg-clip-text text-transparent`}
                  >
                    {event.method}
                  </span>
                </div>

                {/* STATUS */}
                <div
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl ${
                    event.status >= 200 && event.status < 300
                      ? "bg-green-500/20 text-green-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {getStatusIcon(event.status)}
                  <span className="font-bold">{event.status}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* GRID 1 — URL & TIMING */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

          {/* URL CARD */}
          <div className="lg:col-span-2 bg-slate-800/80 p-6 rounded-2xl border border-slate-700/50">
            <div className="flex justify-between mb-3">
              <h3 className="text-white font-semibold text-lg flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-400" /> Request URL
              </h3>

              <button
                onClick={() => copyToClipboard(event.url)}
                className="p-2 bg-slate-700/50 rounded hover:bg-slate-700"
              >
                {copied ? <Check /> : <Copy />}
              </button>
            </div>

            <p className="text-slate-300 text-sm break-all bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
              {event.url}
            </p>
          </div>

          {/* TIME CARD */}
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/50">
            <h3 className="text-white font-semibold text-lg flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-purple-400" /> Timing
            </h3>

            <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50 mb-3">
              <p className="text-xs text-slate-500">Request Time</p>
              <p className="text-slate-200 font-mono text-sm">
                {event.requestTime}
              </p>
            </div>

            <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
              <p className="text-xs text-slate-500">Response Time</p>
              <p className="text-slate-200 font-mono text-sm">
                {event.responseTime}
              </p>
            </div>
          </div>
        </div>

        {/* GRID 2 — FULL EVENT DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

          {/* REQUEST HEADERS */}
          <Card title="Request Headers" color="from-amber-500 to-yellow-500">
            {event.requestHeaders || "No headers"}
          </Card>

          {/* REQUEST BODY */}
          <Card title="Request Body" color="from-indigo-500 to-purple-500">
            {event.requestBody || "No request body"}
          </Card>

          {/* RESPONSE HEADERS */}
          <Card title="Response Headers" color="from-green-500 to-emerald-500">
            {event.responseHeaders || "No response headers"}
          </Card>

          {/* RESPONSE BODY */}
          <Card title="Response Body" color="from-pink-500 to-red-500">
            {event.responseBody || "No response body"}
          </Card>

          {/* USER AGENT + IP */}
          <Card title="Client Info" color="from-blue-500 to-purple-500">
            <p className="text-xs text-slate-500 mb-1">User Agent</p>
            <p className="text-slate-300 text-sm break-all mb-3">
              {event.userAgent || "Unknown"}
            </p>

            <p className="text-xs text-slate-500 mb-1">Client IP</p>
            <p className="text-slate-300 text-sm">
              {event.clientIp || "Unknown"}
            </p>
          </Card>
        </div>

        {/* REPLAY BUTTON */}
        <button
          onClick={() =>
            (window.location.href = `http://localhost:8086/replay/${event.id}`)
          }
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3"
        >
          <Play className="w-6 h-6" /> Replay Request
        </button>
      </div>
    </div>
  );
}

/* -------------------------- SMALL REUSABLE CARD ---------------------- */

function Card({ title, color, children }) {
  return (
    <div className="relative group">
      <div
        className={`absolute inset-0 bg-gradient-to-r ${color} rounded-2xl blur opacity-0 group-hover:opacity-20 transition`}
      ></div>
      <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6">
        <h3 className="text-lg font-semibold text-white mb-3">{title}</h3>
        <pre className="text-slate-300 bg-slate-900/50 p-4 rounded-lg border border-slate-700/50 overflow-auto text-sm max-h-64 whitespace-pre-wrap">
          {children}
        </pre>
      </div>
    </div>
  );
}
