"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { useAnchorClick } from "@/components/animations/SmoothScrollProvider";
import type { Profile } from "@/types/portfolio";

const navLinks = [
  { href: "#projects", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

function shortName(name: string) {
  return name.split(" ").slice(0, 2).join(" ");
}

export default function Header({ profile }: { profile: Profile }) {
  const [open, setOpen] = useState(false);
  const handleAnchorClick = useAnchorClick(-96);

  const onNavClick = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    handleAnchorClick(event, href);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4">
      <div className="pointer-events-auto mx-auto flex max-w-fit items-center gap-2 rounded-full border border-stone-200/80 bg-white/80 p-1.5 pl-5 shadow-[0_8px_30px_-12px_rgba(12,10,9,0.18)] backdrop-blur-md">
        <Link
          href="#home"
          onClick={onNavClick("#home")}
          className="mr-2 whitespace-nowrap text-sm font-bold tracking-tight text-stone-950"
        >
          {shortName(profile.name)}
        </Link>

        <nav className="hidden items-center md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavClick(link.href)}
              className="rounded-full px-3.5 py-2 text-sm text-stone-600 transition hover:bg-stone-100 hover:text-stone-950"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href={profile.cvFileUrl}
          download
          className="hidden items-center gap-2 rounded-full bg-stone-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800 sm:inline-flex"
        >
          <Download className="h-4 w-4" />
          Download CV
        </a>

        <button
          type="button"
          className="rounded-full p-2 text-stone-700 hover:bg-stone-100 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-sm rounded-3xl border border-stone-200 bg-white/95 p-3 shadow-xl backdrop-blur-md md:hidden">
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onNavClick(link.href)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-stone-700 hover:bg-stone-100"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={profile.cvFileUrl}
              download
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
