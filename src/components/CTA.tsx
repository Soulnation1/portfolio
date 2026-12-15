"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";
import Reveal from "@/components/animations/Reveal";
import { mailtoHref } from "@/lib/links";
import type { Profile } from "@/types/portfolio";

export default function CTA({ profile }: { profile: Profile }) {
  const email = profile.social.email.replace(/^mailto:/, "");

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-24 sm:px-8">
      <Reveal variant="fade-up" y={64}>
        <div className="relative overflow-hidden rounded-[32px] bg-stone-950 px-6 py-14 text-white sm:px-14 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_80%_at_100%_0%,rgba(99,102,241,0.35),transparent),radial-gradient(ellipse_40%_60%_at_0%_100%,rgba(16,185,129,0.25),transparent)]"
          />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-400">Contact</p>
            <h2 className="mt-3 max-w-3xl text-4xl font-bold tracking-[-0.035em] sm:text-6xl">
              Have a product to build? Let&apos;s talk.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-stone-400">
              I&apos;m open to full-time roles, contracts and freelance projects across web, backend and mobile.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={mailtoHref(profile.social.email)}
                className="magnetic-btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-stone-950 transition hover:bg-stone-200 sm:w-auto"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="sm:hidden">Email me</span>
                <span className="hidden sm:inline">{email}</span>
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3.5 text-sm font-semibold transition hover:bg-white/10 sm:flex-none"
              >
                <LinkedInIcon className="h-4 w-4" />
                LinkedIn
                <ArrowUpRight className="h-4 w-4 text-stone-400" />
              </a>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3.5 text-sm font-semibold transition hover:bg-white/10 sm:flex-none"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-4 w-4 text-stone-400" />
              </a>
            </div>
            <p className="mt-4 break-all text-sm text-stone-400 sm:hidden">{email}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
