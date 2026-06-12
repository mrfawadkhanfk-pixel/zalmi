"use client";
import { useState } from "react";

const navLinks = ["Home", "Shop", "New Arrivals", "Best Sellers", "About", "Contact"];
const categories = ["Norozi Chappal", "Kaptaan Chappal", "Charsadda Chappal", "Zalmi Chappal", "Zardari Chappal", "Panjedar Chappal", "Kohati Chappal", "Quetta Chappal", "Peshawari Kheri"];

export default function Navbar() {
  const [catOpen, setCatOpen] = useState(false);
  const [cartCount] = useState(2);

  return (
    <nav className="bg-[#F2EBD8] border-b border-[#E2D0B0] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#1B2D1B] flex items-center justify-center text-white font-bold text-sm font-serif">Z</div>
          <div>
            <div className="font-bold text-[#1B2D1B] text-sm tracking-wide font-serif leading-none">ZALMI & SONS</div>
            <div className="text-[#C4963B] text-[9px] tracking-widest uppercase">Peshawari Heritage · Est. 2015</div>
          </div>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-7 text-sm text-[#1B2D1B] font-sans">
          {navLinks.map((link) =>
            link === "Shop" ? null : link === "Categories" ? null : (
              <a key={link} href="#" className="hover:text-[#C4963B] transition-colors">
                {link}
              </a>
            )
          )}
          <div className="relative">
            <button
              onClick={() => setCatOpen(!catOpen)}
              className="flex items-center gap-1 hover:text-[#C4963B] transition-colors"
            >
              Categories
              <svg className={`w-3 h-3 transition-transform ${catOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            {catOpen && (
              <div className="absolute top-full left-0 mt-2 bg-white shadow-xl rounded-lg py-2 w-52 z-50 border border-[#E2D0B0]">
                {categories.map((c) => (
                  <a key={c} href="#" className="block px-4 py-2 text-sm hover:bg-[#F2EBD8] hover:text-[#C4963B] transition-colors">{c}</a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 text-[#1B2D1B]">
          <button aria-label="Search" className="hover:text-[#C4963B] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path strokeLinecap="round" d="m21 21-4.35-4.35"/></svg>
          </button>
          <button aria-label="Account" className="hover:text-[#C4963B] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </button>
          <button aria-label="Cart" className="relative hover:text-[#C4963B] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            <span className="absolute -top-2 -right-2 bg-[#C4963B] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">{cartCount}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
