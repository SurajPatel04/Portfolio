import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from './ThemeContext';
import { useState, useEffect, useRef } from 'react';
import { Menu, X, Terminal, ArrowUpRight } from 'lucide-react';
import BrandLogo from './components/BrandLogo';

const NAV_ITEMS = [
  { id: 'tech', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
      if (window.scrollY < 260) {
        setActiveId('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [theme]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (isMobileMenuOpen && navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };

    const handleScrollEvent = () => {
      if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    };

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('touchstart', handleOutsideClick);
      const timeoutId = setTimeout(() => {
        window.addEventListener('scroll', handleScrollEvent, { passive: true });
      }, 100);

      return () => {
        clearTimeout(timeoutId);
        document.removeEventListener('mousedown', handleOutsideClick);
        document.removeEventListener('touchstart', handleOutsideClick);
        window.removeEventListener('scroll', handleScrollEvent);
      };
    }
  }, [isMobileMenuOpen]);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setIsMobileMenuOpen(false);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  if (theme === 'terminal') return null;

  const pillTarget = hoveredId ?? activeId;

  return (
    <header ref={navRef} className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4">
        <nav
          className={`pointer-events-auto transition-all duration-500 ease-out rounded-2xl ${
            isScrolled || isMobileMenuOpen
              ? 'bg-[#101014]/82 backdrop-blur-xl border border-white/[0.08] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.75)] px-4 sm:px-5 py-2.5'
              : 'bg-transparent border border-transparent px-1 sm:px-2 py-2.5'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Brand Mark */}
            <a
              href="#top"
              onClick={(e) => handleScroll(e, 'top')}
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <BrandLogo className="w-8 h-8 shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-[0_4px_16px_rgba(0,0,0,0.45)]" />
              <div className="flex flex-col leading-none">
                <span className="text-[15px] font-semibold tracking-tight text-zinc-100">
                  Suraj Patel
                </span>
                <span className="hidden sm:block text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-500 mt-0.5">
                  Full Stack · AI
                </span>
              </div>
            </a>

            {/* Center Links */}
            <div
              className="hidden md:flex items-center gap-0.5 bg-white/[0.03] border border-white/[0.06] rounded-full p-1"
              onMouseLeave={() => setHoveredId(null)}
            >
              {NAV_ITEMS.map((item) => {
                const isSelected = pillTarget === item.id;
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleScroll(e, item.id)}
                    onMouseEnter={() => setHoveredId(item.id)}
                    className={`relative px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-200 ${
                      isActive || isSelected ? 'text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full bg-white/[0.09] border border-white/[0.08]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="hidden md:flex items-center gap-2.5">
              <button
                onClick={toggleTheme}
                title="Switch to Terminal Mode"
                className="group inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/[0.03] hover:bg-emerald-500/10 border border-white/[0.08] hover:border-emerald-400/35 text-zinc-400 hover:text-emerald-300 transition-all duration-300 cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5 transition-transform duration-300 group-hover:scale-110" />
                <span className="hidden lg:inline font-mono text-[11px] tracking-wider uppercase">
                  CLI
                </span>
              </button>

              <button
                onClick={(e) => handleScroll(e, 'resume')}
                className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-[13px] tracking-tight transition-all duration-200 active:scale-95 cursor-pointer shadow-[0_1px_0_rgba(255,255,255,0.4)_inset]"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={toggleTheme}
                title="Switch to Terminal Mode"
                className="inline-flex items-center gap-1.5 h-10 px-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-300 hover:text-emerald-300 active:scale-95 transition-all cursor-pointer"
                aria-label="Switch to Terminal Mode"
              >
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="font-mono text-[11px] uppercase tracking-wider">CLI</span>
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] text-zinc-200 hover:bg-white/[0.08] active:scale-95 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="md:hidden overflow-hidden"
              >
                <div className="pt-3 mt-3 border-t border-white/[0.08] flex flex-col gap-1 pb-1">
                  {NAV_ITEMS.map((item, idx) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleScroll(e, item.id)}
                      className={`flex items-center justify-between px-3.5 py-3 min-h-[44px] rounded-xl text-[15px] font-medium transition-colors ${
                        activeId === item.id
                          ? 'bg-white/[0.08] text-zinc-100'
                          : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] text-zinc-500">0{idx + 1}</span>
                    </a>
                  ))}
                  <div className="pt-2.5 mt-1.5 border-t border-white/[0.06]">
                    <button
                      onClick={(e) => handleScroll(e, 'resume')}
                      className="w-full min-h-[46px] inline-flex items-center justify-center gap-1.5 bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm py-3 rounded-xl active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <span>View Resume</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </header>
  );
}
