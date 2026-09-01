'use client';

import React from 'react';
import { TrendingUp } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-gradient-to-b from-[#fff5f6] via-[#fae8eb] to-[#f8dfe3] border-t border-rose-200/90 text-slate-800 mt-3 py-5 sm:py-6 px-6 sm:px-12 select-none shadow-2xs">
      <div className="max-w-[1720px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 text-xs">
        {/* Column 1: Explore Our Tools */}
        <div className="space-y-2">
          <h4 className="font-black text-slate-900 text-sm tracking-tight">Explore Our Tools</h4>
          <ul className="space-y-1.5 text-slate-700 font-semibold">
            <li><a href="#" className="hover:text-rose-600 transition">ATS CV Builder</a></li>
            <li><a href="#" className="hover:text-rose-600 transition">Surat Lamaran</a></li>
            <li><a href="#" className="hover:text-rose-600 transition">Practice Question</a></li>
            <li><a href="#" className="hover:text-rose-600 transition">Latihan Interview</a></li>
          </ul>
        </div>

        {/* Column 2: Learn with Us */}
        <div className="space-y-2">
          <h4 className="font-black text-slate-900 text-sm tracking-tight">Learn with Us</h4>
          <ul className="space-y-1.5 text-slate-700 font-semibold">
            <li><a href="#" className="hover:text-rose-600 transition">Job Portal</a></li>
            <li><a href="#" className="hover:text-rose-600 transition">Courses</a></li>
          </ul>
        </div>

        {/* Column 3: Perusahaan */}
        <div className="space-y-2">
          <h4 className="font-black text-slate-900 text-sm tracking-tight">Perusahaan</h4>
          <ul className="space-y-1.5 text-slate-700 font-semibold">
            <li><a href="#" className="hover:text-rose-600 transition">About Us</a></li>
            <li><a href="#" className="hover:text-rose-600 transition">Blogs</a></li>
            <li><a href="#" className="hover:text-rose-600 transition">For Corporates</a></li>
            <li><a href="#" className="hover:text-rose-600 transition">For University</a></li>
            <li><a href="#" className="hover:text-rose-600 transition">For Students</a></li>
            <li><a href="#" className="hover:text-rose-600 transition">Rewards Page</a></li>
            <li><a href="#" className="hover:text-rose-600 transition">Terms of Use</a></li>
          </ul>
        </div>

        {/* Column 4: Consumer Complaint Service */}
        <div className="space-y-2">
          <h4 className="font-black text-slate-900 text-sm tracking-tight">Consumer Complaint Service</h4>
          <div className="space-y-1.5 text-slate-700 leading-relaxed font-semibold">
            <p>Directorate General of Consumer Protection and Trade Compliance of the Ministry of Trade of the Republic of Indonesia</p>
            <p className="font-extrabold pt-0.5 text-slate-900">+62 85156969597</p>
            <p className="text-[11px] text-slate-500 italic font-medium">(WhatsApp only)</p>
          </div>
        </div>

        {/* Column 5: Follow Social Media & Logo */}
        <div className="space-y-3 flex flex-col justify-between">
          <div className="space-y-1.5">
            <h4 className="font-black text-slate-900 text-sm tracking-tight">Follow CareerPeak&apos;s social media!</h4>
            <div className="flex items-center gap-2.5 text-slate-700 pt-0.5">
              {/* Facebook SVG */}
              <a href="#" className="w-7 h-7 rounded-full bg-rose-200/70 hover:bg-gradient-to-br hover:from-rose-600 hover:to-red-600 hover:text-white flex items-center justify-center transition shadow-2xs" title="Facebook">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a href="#" className="w-7 h-7 rounded-full bg-rose-200/70 hover:bg-gradient-to-br hover:from-rose-600 hover:to-red-600 hover:text-white flex items-center justify-center font-bold text-xs transition shadow-2xs" title="LinkedIn">
                in
              </a>

              {/* Instagram SVG */}
              <a href="#" className="w-7 h-7 rounded-full bg-rose-200/70 hover:bg-gradient-to-br hover:from-rose-600 hover:to-red-600 hover:text-white flex items-center justify-center transition shadow-2xs" title="Instagram">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* YouTube SVG */}
              <a href="#" className="w-7 h-7 rounded-full bg-rose-200/70 hover:bg-gradient-to-br hover:from-rose-600 hover:to-red-600 hover:text-white flex items-center justify-center transition shadow-2xs" title="YouTube">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>

              {/* TikTok SVG */}
              <a href="#" className="w-7 h-7 rounded-full bg-rose-200/70 hover:bg-gradient-to-br hover:from-rose-600 hover:to-red-600 hover:text-white flex items-center justify-center transition shadow-2xs" title="TikTok">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-1.01v8.27c0 1.58-.39 3.19-1.23 4.54-.78 1.27-1.92 2.3-3.26 2.92-1.39.64-2.95.88-4.48.74-1.53-.14-3.03-.76-4.22-1.74-1.24-1.02-2.1-2.42-2.45-3.97-.37-1.58-.19-3.27.49-4.7.67-1.42 1.83-2.55 3.25-3.17 1.46-.64 3.12-.76 4.67-.34V14.8c-.89-.25-1.87-.16-2.7.25-.83.41-1.48 1.14-1.77 2.02-.29.89-.17 1.89.32 2.69.49.8 1.34 1.34 2.27 1.47.93.13 1.89-.1 2.65-.67.76-.57 1.22-1.47 1.25-2.42V.02z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* CareerPeak Logo & Copyright */}
          <div className="space-y-1 pt-1">
            <div className="flex items-center gap-2 text-rose-700 font-black text-lg tracking-tight">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-rose-600 via-red-600 to-rose-700 text-white flex items-center justify-center shadow-xs">
                <TrendingUp size={16} />
              </div>
              <span>CareerPeak ATS</span>
            </div>
            <p className="text-[11px] text-slate-600 font-semibold">
              © {new Date().getFullYear()} CareerPeak ATS. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
