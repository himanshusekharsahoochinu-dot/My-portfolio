import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { CustomLinksState, PERSONAL_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  customLinks: CustomLinksState;
  onOpenResumeModal: () => void;
  onOpenLinksModal: (focusField?: 'github' | 'linkedin' | 'email') => void;
}

export default function HeroSection({
  customLinks,
  onOpenResumeModal,
  onOpenLinksModal,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(PERSONAL_INFO.typingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setTypedText(PERSONAL_INFO.typingRoles[0]);
      return;
    }

    const currentRole = PERSONAL_INFO.typingRoles[roleIndex];
    let timeoutId: number;

    if (!isDeleting && typedText === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && typedText === '') {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.typingRoles.length);
      }, 280);
    } else {
      const delta = isDeleting ? 42 : 78;
      timeoutId = window.setTimeout(() => {
        const nextLength = typedText.length + (isDeleting ? -1 : 1);
        setTypedText(currentRole.slice(0, nextLength));
      }, delta);
    }

    return () => window.clearTimeout(timeoutId);
  }, [typedText, isDeleting, roleIndex]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSocialClick = (platform: 'github' | 'linkedin') => {
    const url = customLinks[platform]?.trim();
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onOpenLinksModal(platform);
    }
  };

  const portraitSrc = customLinks.profilePhoto || PERSONAL_INFO.profileImage;

  return (
    <section
      id="top"
      className="relative z-10 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Ambient Radial Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-gradient-to-tr from-blue-600/18 via-indigo-600/12 to-violet-600/18 blur-[120px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="font-mono text-sm font-medium tracking-wide text-blue-400">
              Hello, I&apos;m
            </p>

            <h1
              className="mt-3 font-display font-extrabold tracking-tight text-white leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)' }}
            >
              {PERSONAL_INFO.fullName}
            </h1>

            <p className="mt-3 text-lg font-semibold text-slate-200 sm:text-xl">
              {PERSONAL_INFO.heroSubtitle}
            </p>

            {/* Animated Typing Line */}
            <div className="mt-3 flex items-center gap-2 text-base sm:text-lg text-slate-300">
              <span className="text-slate-400">Focusing on</span>
              <span className="font-display font-semibold bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
                {typedText}
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-5 w-0.5 bg-blue-400 animate-pulse"
              />
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300/95">
              &ldquo;{PERSONAL_INFO.heroSummary}&rdquo;
            </p>

            {/* Three Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:from-blue-500 hover:to-violet-500 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenResumeModal}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl border border-slate-700/80 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-slate-100 hover:border-blue-500/60 hover:bg-slate-800/80 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
              >
                <Download className="h-4 w-4 text-blue-400" />
                <span>Download My Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl border border-slate-800 bg-transparent px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-violet-500/60 hover:text-white hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 cursor-pointer"
              >
                <Mail className="h-4 w-4 text-violet-400" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-4">
              <span className="text-xs font-medium text-slate-400">Profiles</span>
              <span aria-hidden="true" className="h-px w-6 bg-slate-800" />
              <button
                type="button"
                onClick={() => handleSocialClick('github')}
                aria-label="GitHub profile"
                title={customLinks.github ? 'Open GitHub Profile' : 'Add your GitHub profile URL'}
                className="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-blue-500/60 hover:text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
              >
                <Github className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => handleSocialClick('linkedin')}
                aria-label="LinkedIn profile"
                title={
                  customLinks.linkedin ? 'Open LinkedIn Profile' : 'Add your LinkedIn profile URL'
                }
                className="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-violet-500/60 hover:text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 cursor-pointer"
              >
                <Linkedin className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Glowing Circular Portrait Frame */}
          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <div className="relative flex flex-col items-center">
              {/* Outer Glowing Halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-500/35 via-indigo-500/20 to-violet-500/35 blur-2xl"
              />

              {/* Subtle Rotating Orbital Ring */}
              <div
                aria-hidden="true"
                className="animate-spin-slow absolute -inset-3 rounded-full border border-dashed border-blue-400/30"
              />

              {/* Floating Circular Container */}
              <div className="animate-float-slow relative h-64 w-64 sm:h-76 sm:w-76 lg:h-[340px] lg:w-[340px] rounded-full p-[3px] bg-gradient-to-tr from-blue-500 via-indigo-500 to-violet-500 shadow-2xl shadow-blue-900/40">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[#070B1A] flex items-center justify-center">
                  {!photoError ? (
                    <img
                      src={portraitSrc}
                      alt="Himanshu Sekhar Sahoo portrait"
                      referrerPolicy="no-referrer"
                      onError={() => setPhotoError(true)}
                      className="h-full w-full object-cover object-[50%_16%] scale-[1.08]"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(59,130,246,0.22),transparent_58%),radial-gradient(circle_at_75%_75%,rgba(139,92,246,0.22),transparent_55%),#060A18] px-6 text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-blue-400/30 bg-slate-900/80 shadow-inner">
                        <span className="font-display text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                          HSS
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Identity Strip Below Hero Split */}
        <div className="mt-14 border-t border-slate-800/80 pt-7">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs font-medium text-slate-400">Degree Specialization</p>
              <p className="mt-1 font-display text-sm font-semibold text-slate-100">
                B.Tech CSE (AI &amp; ML)
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">Institution</p>
              <p className="mt-1 font-display text-sm font-semibold text-slate-100">
                GITA Autonomous College, Bhubaneswar
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">Location</p>
              <p className="mt-1 font-display text-sm font-semibold text-slate-100">
                Khaira, Balasore, Odisha, India
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">Community Role</p>
              <p className="mt-1 font-display text-sm font-semibold text-slate-100">
                Marketing Member · CodeUdaan
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
