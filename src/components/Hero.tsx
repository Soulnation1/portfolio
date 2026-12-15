"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, TwitterIcon } from "@/components/icons/SocialIcons";
import { gsap, prefersReducedMotion, registerGsapPlugins } from "@/lib/animations/gsap-config";
import { mailtoHref } from "@/lib/links";
import type { Profile } from "@/types/portfolio";

export default function Hero({ profile }: { profile: Profile }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [firstName, secondName] = profile.name.split(" ");

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!sectionRef.current || prefersReducedMotion()) return;

      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .from(".hero-kicker", { y: 16, opacity: 0, duration: 0.6 })
        .from(".hero-line", { yPercent: 100, opacity: 0, duration: 1.1, stagger: 0.12 }, "-=0.3")
        .from(".hero-fade", { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.6")
        .from(".hero-photo", { y: 40, opacity: 0, scale: 0.96, duration: 1.2, ease: "power3.out" }, "-=1.1");
    },
    { scope: sectionRef },
  );

  const isProfileUrl = (href: string) => {
    try {
      return new URL(href).pathname.replace(/\/$/, "") !== "";
    } catch {
      return false;
    }
  };

  const socials = [
    { href: profile.social.github, label: "GitHub", Icon: GitHubIcon },
    { href: profile.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: profile.social.twitter, label: "X / Twitter", Icon: TwitterIcon },
  ].filter((s) => isProfileUrl(s.href));

  return (
    <section ref={sectionRef} id="home" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[780px] bg-[radial-gradient(ellipse_60%_70%_at_85%_0%,rgba(99,102,241,0.16),transparent),radial-gradient(ellipse_40%_50%_at_5%_20%,rgba(16,185,129,0.1),transparent)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-32 sm:px-8 sm:pt-40 lg:grid-cols-[1fr_340px] lg:gap-16 lg:pb-24">
        <div>
          <p className="hero-kicker flex items-center gap-2.5 text-sm text-stone-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.2)]" />
            {profile.greeting}
          </p>

          <h1 className="mt-6 text-[clamp(3.5rem,12vw,7.5rem)] font-extrabold leading-[0.92] tracking-[-0.055em] text-stone-950">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">{firstName}</span>
            </span>
            <span className="block overflow-hidden pb-3">
              <span className="hero-line text-brand-gradient block">{secondName}.</span>
            </span>
          </h1>

          <p className="hero-fade mt-5 text-xl font-semibold tracking-tight text-stone-900 sm:text-2xl">
            {profile.position}
          </p>
          <p className="hero-fade mt-3 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            {profile.headline}
          </p>

          <div className="hero-fade mt-8 flex flex-wrap gap-3">
            <Link
              href="#projects"
              className="magnetic-btn inline-flex items-center gap-2 rounded-xl bg-stone-950 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(12,10,9,0.2)] transition hover:bg-stone-800"
            >
              View selected work
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={mailtoHref(profile.social.email)}
              className="magnetic-btn inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-6 py-3.5 text-sm font-semibold text-stone-900 transition hover:border-stone-300"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </a>
          </div>

          <div className="hero-fade mt-8 flex items-center gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-500 transition hover:border-stone-300 hover:text-stone-950"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="hero-photo relative mx-auto w-full max-w-[340px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border-[6px] border-white bg-stone-100 shadow-[0_30px_60px_-20px_rgba(79,70,229,0.35)]">
            <Image
              src={profile.profileImage}
              alt={profile.name}
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 1024px) 340px, 340px"
            />
          </div>
          {profile.heroBadges[0] && (
            <div className="absolute -bottom-5 -left-2 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm font-semibold text-stone-900 shadow-lg sm:-left-5">
              {profile.heroBadges[0].text}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
