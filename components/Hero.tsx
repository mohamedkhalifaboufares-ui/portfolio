"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  Maximize2,
  PlayCircle,
  X,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import HeroVisual from "@/components/HeroVisual";
import { profile } from "@/lib/data";

function TypingTagline() {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(profile.taglines[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const current = profile.taglines[index];
    const done = !deleting && length === current.length;
    const empty = deleting && length === 0;

    const delay = done ? 1800 : empty ? 300 : deleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (done) {
        setDeleting(true);
      } else if (empty) {
        setDeleting(false);
        setIndex((value) => (value + 1) % profile.taglines.length);
      } else {
        setLength((value) => value + (deleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [index, length, deleting]);

  return (
    <span className="caret gradient-text font-semibold">
      {profile.taglines[index].slice(0, length)}
    </span>
  );
}

export default function Hero() {
  const [avatarOpen, setAvatarOpen] = useState(false);
  const avatarDialogRef = useRef<HTMLDivElement>(null);
  const avatarCloseRef = useRef<HTMLButtonElement>(null);
  const avatarTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!avatarOpen) return;
    avatarTriggerRef.current = document.activeElement as HTMLButtonElement;
    avatarCloseRef.current?.focus();
    return () => avatarTriggerRef.current?.focus();
  }, [avatarOpen]);

  useEffect(() => {
    if (!avatarOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAvatarOpen(false);
        return;
      }
      if (event.key !== "Tab" || !avatarDialogRef.current) return;

      const focusables = avatarDialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [avatarOpen]);

  return (
    <section
      id="accueil"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      <div className="grid-overlay pointer-events-none absolute inset-0" />
      <div className="blob -left-32 top-10 h-96 w-96 bg-violet-600" />
      <div className="blob right-0 top-40 h-80 w-80 bg-cyan-500" style={{ animationDelay: "-6s" }} />
      <div className="blob bottom-0 left-1/3 h-72 w-72 bg-pink-500" style={{ animationDelay: "-12s" }} />

      <div className="container-page relative z-10 grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="reveal">
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <button
              ref={avatarTriggerRef}
              type="button"
              onClick={() => setAvatarOpen(true)}
              aria-label="Afficher mon avatar en grand"
              aria-haspopup="dialog"
              className="group relative inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-violet-500 to-pink-500 p-[3px] shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070913] sm:h-24 sm:w-24"
            >
              <Image
                src={profile.avatar}
                alt={`Avatar numérique de ${profile.name}`}
                width={96}
                height={96}
                className="h-full w-full rounded-full object-cover"
                priority
              />
              <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#0b0e1a]/90 text-cyan-300 shadow-lg backdrop-blur transition-colors group-hover:text-white">
                <Maximize2 size={12} />
              </span>
            </button>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </div>
          </div>

          <h1 className="text-[2.4rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Salut, je suis
            <br />
            <span className="gradient-text">Mohamed Khalifa</span>
            <br />
            Boufares<span className="text-violet-400">.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.role}. Je construis des applications web, des pipelines de
            données et des projets IoT — avec une curiosité sans limite pour
            l&apos;intelligence artificielle.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <span>Je suis</span>
            <TypingTagline />
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projets" className="btn-primary">
              Voir mes projets <ArrowUpRight size={16} />
            </a>
            <a href="#contact" className="btn-outline">
              <Mail size={16} /> Me contacter
            </a>
            <a
              href="#cv-video"
              className="inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm font-medium text-slate-400 transition-colors hover:text-violet-300"
            >
              <PlayCircle size={17} /> CV interactif
            </a>
            <a
              href="/CV-Mohamed-Khalifa-Boufares.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm font-medium text-slate-400 transition-colors hover:text-cyan-300"
            >
              <Download size={16} /> Télécharger mon CV
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-400 transition-colors hover:text-cyan-300"
            >
              <GithubIcon size={21} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 transition-colors hover:text-cyan-300"
            >
              <LinkedinIcon size={21} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="text-slate-400 transition-colors hover:text-cyan-300"
            >
              <Mail size={21} />
            </a>
            <span className="h-5 w-px bg-white/15" />
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <MapPin size={14} /> {profile.location}
            </span>
          </div>
        </div>

        <HeroVisual />
      </div>

      <a
        href="#apropos"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-400 transition-colors hover:text-white sm:flex"
        aria-label="Aller à la section à propos"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown size={16} className="animate-bob" />
      </a>

      {avatarOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setAvatarOpen(false)}
          role="presentation"
        >
          <div
            ref={avatarDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="avatar-dialog-title"
            className="glass relative max-h-[calc(100svh-2rem)] w-full max-w-lg overflow-y-auto rounded-3xl p-4 sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={avatarCloseRef}
              type="button"
              onClick={() => setAvatarOpen(false)}
              aria-label="Fermer l'avatar"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-black/40 text-slate-300 transition-colors hover:border-white/30 hover:text-white"
            >
              <X size={18} />
            </button>

            <p
              id="avatar-dialog-title"
              className="mb-4 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-300"
            >
              Mon avatar
            </p>

            <div className="relative mx-auto w-full max-w-md">
              <div
                className="absolute -inset-5 rounded-full bg-gradient-to-br from-cyan-400/25 via-violet-500/25 to-pink-500/25 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative aspect-square overflow-hidden rounded-full border border-white/10 bg-white/[0.04] p-2">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <Image
                    src={profile.avatar}
                    alt={`Avatar numérique de ${profile.name}`}
                    fill
                    sizes="(max-width: 640px) 88vw, 420px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-slate-400">
              Avatar numérique · {profile.name}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
