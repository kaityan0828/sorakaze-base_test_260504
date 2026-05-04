'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';

const businessNav = [
  { href: '/consulting', label: 'PMコンサルティング', num: '01' },
  { href: '/rental', label: 'そらかぜBase貸出', num: '02' },
  { href: '/events', label: 'イベント', num: '03' },
  { href: '/shop', label: '物販・EC', num: '04' },
  { href: '/stay', label: '宿泊・飲食', num: '05・06' },
  { href: '/drone', label: 'ドローン活用', num: '07' },
  { href: '/evtol', label: 'eVTOL拠点運営', num: '08' },
];

const navLinks = [
  { href: '/', label: 'トップ' },
  { href: '/about', label: 'そらかぜBaseとは' },
  { href: null, label: '事業紹介', children: businessNav },
  { href: '/community', label: '塩谷町の皆様へ' },
  { href: '/company', label: '運営会社' },
  { href: '/access', label: 'アクセス' },
  { href: '/contact', label: 'お問い合わせ' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ${
          isScrolled ? 'bg-navy shadow-md' : 'bg-navy/95 backdrop-blur-xl'
        } border-b border-white/8`}
      >
        <div className="max-w-7xl mx-auto px-6 h-[70px] flex items-center justify-between" ref={dropdownRef}>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
            <div className="w-[42px] h-[42px] rounded-full bg-gradient-to-br from-sky to-accent flex items-center justify-center">
              <div className="text-white text-xs font-bold leading-tight text-center">
                そら<br />かぜ
              </div>
            </div>
            <span className="text-white text-xl font-semibold tracking-wide font-serif">
              そらかぜBase
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="relative">
                  <button
                    onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                    className="px-3 py-2 text-sm text-white/80 hover:text-sky hover:bg-sky/8 rounded transition-all duration-200 flex items-center gap-1"
                  >
                    {link.label}
                    <svg
                      className={`w-3 h-3 transition-transform duration-200 ${openDropdown === link.label ? 'rotate-180' : ''}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openDropdown === link.label && (
                    <div className="absolute top-full left-0 mt-1 w-56 bg-navy border border-white/10 rounded-lg shadow-xl overflow-hidden z-50">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-white/75 hover:text-sky hover:bg-sky/8 transition-all border-b border-white/5 last:border-0"
                        >
                          <span className="text-xs text-sky/60 font-mono w-8 flex-shrink-0">{child.num}</span>
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href!}
                  className="px-3 py-2 text-sm text-white/80 hover:text-sky hover:bg-sky/8 rounded transition-all duration-200"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Right side: SNS + Login */}
          <div className="hidden lg:flex items-center gap-2 ml-3 pl-3 border-l border-white/15">
            {[
              { label: 'IG', href: 'https://instagram.com' },
              { label: 'YT', href: 'https://youtube.com' },
              { label: 'LN', href: 'https://line.me' },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-[32px] h-[32px] rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:border-sky hover:text-sky hover:bg-sky/8 transition-all text-xs"
              >
                {social.label}
              </a>
            ))}
            <Link
              href="/auth/login"
              className="ml-1 px-4 py-1.5 text-sm border border-sky/50 text-sky hover:bg-sky hover:text-white rounded-full transition-all duration-200"
            >
              ログイン
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 cursor-pointer p-1.5"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className={`block w-6 h-0.5 bg-white rounded transition-all duration-300 ${isMobileMenuOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white rounded transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white rounded transition-all duration-300 ${isMobileMenuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <nav
        className={`fixed top-[70px] left-0 right-0 bottom-0 z-40 bg-navy overflow-y-auto transform transition-transform duration-300 lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {navLinks.map((link) =>
          link.children ? (
            <div key={link.label}>
              <div className="px-8 py-4 text-sm text-sky/70 font-semibold border-b border-white/8 tracking-widest uppercase">
                {link.label}
              </div>
              {link.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-10 py-3 text-base text-white/80 hover:text-sky border-b border-white/5 transition-colors"
                >
                  <span className="text-xs text-sky/50 font-mono w-8">{child.num}</span>
                  {child.label}
                </Link>
              ))}
            </div>
          ) : (
            <Link
              key={link.href}
              href={link.href!}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-8 py-4 text-lg text-white/85 hover:text-sky border-b border-white/8 transition-colors font-serif"
            >
              {link.label}
            </Link>
          )
        )}
        <div className="px-8 py-6 flex gap-3">
          <Link href="/auth/login" onClick={() => setIsMobileMenuOpen(false)}
            className="flex-1 text-center py-3 border border-sky text-sky rounded-lg hover:bg-sky hover:text-white transition-all">
            ログイン
          </Link>
          <Link href="/auth/signup" onClick={() => setIsMobileMenuOpen(false)}
            className="flex-1 text-center py-3 bg-sky text-white rounded-lg hover:bg-sky/80 transition-all">
            新規登録
          </Link>
        </div>
      </nav>
    </>
  );
}
