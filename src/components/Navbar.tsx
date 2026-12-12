"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface NavDropdownItem {
  label: string;
  href: string;
  description: string;
}

interface NavGroup {
  label: string;
  items?: NavDropdownItem[];
  href?: string;
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: "About",
    items: [
      {
        label: "Biography & Journey",
        href: "/about",
        description: "Academic credentials, philosophy & career timeline",
      },
      {
        label: "Professional Appointments",
        href: "/appointments",
        description: "External POSH Committee roles & corporate directorships",
      },
      {
        label: "Awards & Recognition",
        href: "/awards",
        description: "MSME certification, Saadhak 2023 Award & media features",
      },
    ],
  },
  {
    label: "Expertise",
    items: [
      {
        label: "All Practice Verticals",
        href: "/expertise",
        description: "Overview of POSH, NLP & Corporate Governance practice",
      },
      {
        label: "POSH & Workplace Safety",
        href: "/expertise/posh-workplace-safety",
        description: "Employee training, ICC workshops, SHe-Box & LMS content",
      },
      {
        label: "Corporate Training & NLP",
        href: "/expertise/corporate-training-nlp",
        description: "Stress resilience, leadership & Metapsychology Hacks",
      },
      {
        label: "Governance & Compliance",
        href: "/expertise/corporate-governance-compliance",
        description: "Company Secretary, Companies Act & IPO-readiness advisory",
      },
    ],
  },
  {
    label: "Portfolio",
    href: "/portfolio",
  },
  {
    label: "Speaking",
    href: "/speaking",
  },
  {
    label: "Insights",
    items: [
      {
        label: "Insights & Case Studies",
        href: "/insights",
        description: "Compliance briefings, SME funding & training case studies",
      },
      {
        label: "Gallery & Media",
        href: "/gallery",
        description: "Corporate training, summits & recognition photographs",
      },
    ],
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [hoverMenu, setHoverMenu] = useState<{ path: string; name: string | null }>({
    path: "",
    name: null,
  });
  const [clickMenu, setClickMenu] = useState<{ path: string; name: string | null }>({
    path: "",
    name: null,
  });
  const [mobileState, setMobileState] = useState<{ path: string; open: boolean }>({
    path: "",
    open: false,
  });
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  const hoveredName = hoverMenu.path === pathname ? hoverMenu.name : null;
  const clickedName = clickMenu.path === pathname ? clickMenu.name : null;
  const openMenu = clickedName ?? hoveredName;
  const mobileOpen = mobileState.path === pathname ? mobileState.open : false;
  const setMobileOpen = (open: boolean) => setMobileState({ path: pathname, open });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHoverMenu({ path: pathname, name: null });
        setClickMenu({ path: pathname, name: null });
        setMobileState({ path: pathname, open: false });
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setHoverMenu({ path: pathname, name: null });
        setClickMenu({ path: pathname, name: null });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, [pathname]);

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? "border-b border-[#3A2F16] bg-[#0B0A09]/95 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-md"
          : "border-b border-[#3A2F16]/80 bg-[#0B0A09]/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="group flex flex-col focus:outline-none"
          aria-label="Pavithra P — Home"
        >
          <span className="font-serif text-2xl font-bold tracking-tight text-[#F2C149] transition-colors group-hover:text-[#FFCF00]">
            Pavithra P
          </span>
          <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C9C9C9]">
            CS · LLB · POSH · NLP
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          <Link
            href="/"
            className={`relative py-1 text-sm font-medium transition-colors ${
              pathname === "/" ? "text-white font-semibold" : "text-[#C9C9C9] hover:text-white"
            }`}
          >
            Home
            {pathname === "/" && (
              <span className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#F2C149]" />
            )}
          </Link>

          {NAV_GROUPS.map((group) => {
            if (group.href) {
              const active = pathname === group.href || pathname?.startsWith(`${group.href}/`);
              return (
                <Link
                  key={group.label}
                  href={group.href}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    active ? "text-white font-semibold" : "text-[#C9C9C9] hover:text-white"
                  }`}
                >
                  {group.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#F2C149]" />
                  )}
                </Link>
              );
            }

            const isOpen = openMenu === group.label;
            const groupActive = group.items?.some(
              (item) => pathname === item.href || pathname?.startsWith(`${item.href}/`)
            );

            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => setHoverMenu({ path: pathname, name: group.label })}
                onMouseLeave={() => setHoverMenu({ path: pathname, name: null })}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => {
                    if (clickedName === group.label) {
                      setClickMenu({ path: pathname, name: null });
                      setHoverMenu({ path: pathname, name: null });
                    } else {
                      setClickMenu({ path: pathname, name: group.label });
                    }
                  }}
                  className={`relative inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors ${
                    groupActive || isOpen
                      ? "text-white font-semibold"
                      : "text-[#C9C9C9] hover:text-white"
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-[#F2C149] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                  {groupActive && (
                    <span className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#F2C149]" />
                  )}
                </button>

                <AnimatePresence>
                  {isOpen && group.items && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.16, ease: "easeOut" }}
                      className="absolute left-0 top-full w-80 pt-3"
                    >
                      <div className="rounded-2xl border border-[#6B5512] bg-[#141414] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                        {group.items.map((item) => {
                          const active =
                            pathname === item.href ||
                            (item.href !== "/expertise" && pathname?.startsWith(`${item.href}/`));
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                                active
                                  ? "bg-[#F2C149]/15 text-[#FFCF00]"
                                  : "text-[#F4F4F4] hover:bg-white/5"
                              }`}
                            >
                              <div
                                className={`text-sm font-semibold ${
                                  active ? "text-[#FFCF00]" : "text-white"
                                }`}
                              >
                                {item.label}
                              </div>
                              <div className="mt-0.5 text-xs leading-relaxed text-[#9A9A9A]">
                                {item.description}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right CTA & Mobile toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="btn-academy-primary hidden whitespace-nowrap px-4 py-2 text-xs tracking-[0.04em] md:inline-flex"
          >
            <span>Book a Consultation</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#6B5512] bg-[#141414] text-[#F2C149] transition-colors hover:border-[#F2C149] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#0B0A09] lg:hidden"
          >
            <div className="space-y-4 px-5 py-6">
              <Link
                href="/"
                className="block border-b border-white/10 pb-2.5 text-base font-semibold text-white hover:text-[#F2C149]"
              >
                Home
              </Link>
              {NAV_GROUPS.map((group) =>
                group.href ? (
                  <Link
                    key={group.label}
                    href={group.href}
                    className="block border-b border-white/10 pb-2.5 text-base font-semibold text-white hover:text-[#F2C149]"
                  >
                    {group.label}
                  </Link>
                ) : (
                  <div key={group.label} className="border-b border-white/10 pb-3">
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2C149]">
                      {group.label}
                    </div>
                    <div className="space-y-1.5 pl-2">
                      {group.items?.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block py-1 text-sm font-medium text-[#DCDCDC] hover:text-[#F2C149]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )
              )}
              <Link
                href="/contact"
                className="btn-academy-primary mt-4 w-full px-5 py-3 text-xs uppercase tracking-[0.1em]"
              >
                <span>Book a Consultation</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FFC107]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
