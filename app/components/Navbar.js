'use client'
import { useState, useEffect } from 'react';
import Link from "next/link";


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('/');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-6 pointer-events-none">
      
      <nav 
        className={`
          relative overflow-hidden pointer-events-auto
          backdrop-blur-2xl bg-white/10 
          border border-white/20
          rounded-3xl shadow-2xl
          transition-all duration-500 ease-out
          ${scrolled 
            ? 'shadow-[0_8px_32px_rgba(0,200,255,0.3)]' 
            : 'shadow-[0_8px_32px_rgba(100,100,255,0.2)]'
          }
        `}
        style={{
          boxShadow: '0 8px 32px rgba(31,38,135,0.37), inset 0 1px 0 rgba(255,255,255,0.18)'
        }}
      >
        {/* Animated gradient */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 animate-pulse"
          style={{ animation: 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite' }}
        ></div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl">
          <div className="absolute w-2 h-2 bg-blue-400 rounded-full top-4 left-10 animate-ping" style={{ animationDuration: '3s' }}></div>
          <div className="absolute w-1 h-1 bg-purple-400 rounded-full top-8 right-20 animate-ping" style={{ animationDuration: '2s', animationDelay: '0.5s' }}></div>
          <div className="absolute w-1.5 h-1.5 bg-pink-400 rounded-full bottom-4 left-32 animate-ping" style={{ animationDuration: '2.5s', animationDelay: '1s' }}></div>
        </div>

        <div className="relative px-8 py-4 flex items-center justify-between gap-12">
          
          {/* Logo */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur-md group-hover:blur-lg transition-all duration-300"></div>
              <a href='/' className="relative w-10 h-10 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </a>
            </div>
            <h1 className="text-2xl font-black bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-transparent group-hover:from-cyan-200 group-hover:to-purple-400 transition-all duration-300">
              <a href='/'>Chronicle</a>
            </h1>
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-3">
            <NavLink 
              active={activeLink === '/'} 
              onClick={() => setActiveLink('/')}
              href="/"
              label="Dashboard"
              iconPath="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />

            <NavLink 
              active={activeLink === '/events'} 
              onClick={() => setActiveLink('/events')}
              href="/events"
              label="Events"
              iconPath="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </div>
        </div>

        {/* Bottom Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
      </nav>

    </div>
  );
}

function NavLink({ active, href, label, iconPath, onClick }) {
  return (
    <Link
      href={href}
      onClick={() => onClick()}
      className={`
        relative px-6 py-2.5 rounded-2xl font-semibold text-sm
        transition-all duration-300 transform hover:scale-105
        ${active ? 'text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]' : 'text-gray-200 hover:text-white'}
      `}
    >
      <div className={`
        absolute inset-0 rounded-2xl transition-all duration-300
        ${active 
          ? 'bg-gradient-to-r from-blue-500 to-cyan-400 opacity-100'
          : 'bg-white/10 opacity-0 hover:opacity-100'
        }
      `}></div>

      <span className="relative z-10 flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPath} />
        </svg>
        {label}
      </span>
    </Link>
  );
}

