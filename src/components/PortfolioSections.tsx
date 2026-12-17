import { useState } from 'react';
import {
  ArrowUp,
  Award,
  CheckCircle2,
  Code2,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Settings2,
  Users,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  CertificationItem,
  COMMUNITY_EXPERIENCE,
  CustomLinksState,
  PERSONAL_INFO,
  ProjectItem,
  PROJECTS,
  SKILLS,
} from '../data/portfolioData';

interface PortfolioSectionsProps {
  customLinks: CustomLinksState;
  onSelectProject: (project: ProjectItem) => void;
  onSelectCertificate: (cert: CertificationItem) => void;
  onOpenLinksModal: (focusField?: 'github' | 'linkedin' | 'email') => void;
}

export default function PortfolioSections({
  customLinks,
  onSelectProject,
  onSelectCertificate,
  onOpenLinksModal,
}: PortfolioSectionsProps) {
  const [skillFilter, setSkillFilter] = useState<
    'All' | 'Programming' | 'Web Development' | 'Interests'
  >('All');
  const [projectFilter, setProjectFilter] = useState<'All' | 'Software' | 'AI & ML' | 'Web'>('All');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const filteredSkills =
    skillFilter === 'All' ? SKILLS : SKILLS.filter((s) => s.category === skillFilter);

  const filteredProjects =
    projectFilter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === projectFilter);

  const handleProjectLinkClick = (
    e: React.MouseEvent,
    project: ProjectItem,
    type: 'github' | 'demo'
  ) => {
    e.stopPropagation();
    const url = customLinks.projectUrls[project.id]?.[type];
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onSelectProject(project);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      setFormError('Please fill in your name, email, subject, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError(null);
    setFormSubmitted(true);
  };

  const handleResetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setFormSubmitted(false);
    setFormError(null);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative z-10">
      {/* Subtle Domain Marquee Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-slate-800/70 bg-slate-950/40 py-3"
      >
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-medium tracking-wide text-slate-400">
          <span>Software Development</span>
          <span className="text-blue-500">·</span>
          <span>Artificial Intelligence &amp; Machine Learning</span>
          <span className="text-violet-500">·</span>
          <span>Web Development</span>
          <span className="text-blue-500">·</span>
          <span>Problem Solving</span>
          <span className="text-violet-500">·</span>
          <span>Community Leadership at CodeUdaan</span>
          <span className="text-blue-500">·</span>
          <span>Software Development</span>
          <span className="text-violet-500">·</span>
          <span>Artificial Intelligence &amp; Machine Learning</span>
          <span className="text-blue-500">·</span>
          <span>Web Development</span>
          <span className="text-violet-500">·</span>
          <span>Problem Solving</span>
          <span className="text-blue-500">·</span>
          <span>Community Leadership at CodeUdaan</span>
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* ABOUT ME & EDUCATION                                                 */}
      {/* -------------------------------------------------------------------- */}
      <section id="about" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-blue-400">01 · Profile</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              About Me &amp; Education
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* About Narrative */}
            <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
              <h3 className="font-display text-xl font-semibold text-white">
                Engineering Foundations with Purpose
              </h3>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-300">
                {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-slate-800/80 pt-6">
                <p className="text-xs font-medium text-slate-400">Core Identity</p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {PERSONAL_INFO.identityPillars.map((pillar) => (
                    <li
                      key={pillar}
                      className="flex items-center gap-2.5 text-sm font-medium text-slate-200"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400 shrink-0"
                      />
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Education & Location Column */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="glass-panel rounded-2xl p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-500/30 text-blue-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-xs font-medium text-blue-400">Education</p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                    {PERSONAL_INFO.degree}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-slate-300">
                    {PERSONAL_INFO.college}
                  </p>
                </div>

                <div className="mt-8 border-t border-slate-800/80 pt-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-violet-400 shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-slate-400">Home Location</p>
                      <p className="mt-0.5 text-sm font-medium text-slate-200">
                        {PERSONAL_INFO.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* TECHNICAL SKILLS                                                     */}
      {/* -------------------------------------------------------------------- */}
      <section id="skills" className="py-20 sm:py-24 border-t border-slate-800/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium text-blue-400">02 · Capabilities</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Technical Skills
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400">
                Core programming languages, web technologies, and focus areas across artificial intelligence and software development.
              </p>
            </div>

            {/* Interactive Segmented Filter */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/70 p-1 self-start sm:self-auto"
            >
              {(['All', 'Programming', 'Web Development', 'Interests'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={skillFilter === tab}
                  onClick={() => setSkillFilter(tab)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    skillFilter === tab
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((skill) => (
              <article
                key={skill.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/25 bg-gradient-to-br from-blue-500/15 to-violet-500/15 font-mono text-sm font-bold text-blue-300">
                      {skill.monogram}
                    </div>
                    <span className="text-xs font-medium text-slate-400">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                    {skill.focus}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* MY PROJECTS                                                          */}
      {/* -------------------------------------------------------------------- */}
      <section id="projects" className="py-20 sm:py-24 border-t border-slate-800/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium text-blue-400">03 · Selected Work</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                My Projects
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400">
                Hands-on academic and personal software builds spanning record management, predictive modeling, AI classification, and web utilities.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/70 p-1 self-start sm:self-auto"
            >
              {(['All', 'Software', 'AI & ML', 'Web'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={projectFilter === tab}
                  onClick={() => setProjectFilter(tab)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    projectFilter === tab
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
            {filteredProjects.map((project, idx) => {
              const isWide = projectFilter === 'All' && idx < 2;
              const colSpanClass = isWide ? 'lg:col-span-3' : 'lg:col-span-2';
              const projectLinks = customLinks.projectUrls[project.id];
              const hasBrokenImage = brokenImages[project.id];

              return (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  className={`group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer ${colSpanClass}`}
                >
                  <div>
                    {/* 4:3 Project Illustration Container */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                      {!hasBrokenImage ? (
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-950 via-slate-900 to-violet-950 p-6 text-center">
                          <Code2 className="h-8 w-8 text-blue-400" />
                          <p className="mt-2 font-display text-sm font-semibold text-slate-200">
                            {project.title}
                          </p>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B19]/85 via-transparent to-transparent"
                      />
                    </div>

                    <div className="p-6">
                      {/* Unboxed Metadata Line */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono font-medium text-blue-400">
                          {project.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-slate-300">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.technologies.slice(0, 3).join(' · ')}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/70 px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={(e) => handleProjectLinkClick(e, project, 'github')}
                        className="inline-flex items-center gap-1.5 min-h-[36px] rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-blue-500/60 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>{projectLinks?.github ? 'GitHub' : 'Add GitHub'}</span>
                        {projectLinks?.github && <ExternalLink className="h-3 w-3 text-slate-400" />}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleProjectLinkClick(e, project, 'demo')}
                        className="inline-flex items-center gap-1.5 min-h-[36px] rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-violet-500/60 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Globe className="h-3.5 w-3.5 text-violet-400" />
                        <span>{projectLinks?.demo ? 'Live Demo' : 'Add Demo'}</span>
                        {projectLinks?.demo && <ExternalLink className="h-3 w-3 text-slate-400" />}
                      </button>
                    </div>

                    <span className="text-xs font-medium text-blue-400 group-hover:translate-x-0.5 transition-transform">
                      Details
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* COMMUNITY & LEADERSHIP                                               */}
      {/* -------------------------------------------------------------------- */}
      <section id="community" className="py-20 sm:py-24 border-t border-slate-800/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-blue-400">04 · Involvement</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Community &amp; Leadership
            </h2>
          </div>

          <div className="mt-10 glass-panel rounded-2xl p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 text-sm font-medium text-blue-400">
                  <Users className="h-4 w-4" />
                  <span>{COMMUNITY_EXPERIENCE.organization}</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="text-violet-300">{COMMUNITY_EXPERIENCE.role}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  {COMMUNITY_EXPERIENCE.role} at {COMMUNITY_EXPERIENCE.organization}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  {COMMUNITY_EXPERIENCE.description}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {COMMUNITY_EXPERIENCE.highlight}
                </p>
              </div>

              <div className="lg:col-span-5 border-t border-slate-800/80 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <p className="text-xs font-semibold text-slate-400">Key Contributions</p>
                <ul className="mt-4 space-y-3.5">
                  {COMMUNITY_EXPERIENCE.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-blue-400 shrink-0" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* CERTIFICATIONS                                                       */}
      {/* -------------------------------------------------------------------- */}
      <section id="certifications" className="py-20 sm:py-24 border-t border-slate-800/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-blue-400">05 · Credentials</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Certifications
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Verified foundational coursework and technical certifications. Click any credential to view or attach an official certificate image or verification link.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => {
              const attached = customLinks.certificateAttachments[cert.id];
              const isAttached = Boolean(attached?.imageData || attached?.url);

              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => onSelectCertificate(cert)}
                  className="glass-panel glass-panel-hover rounded-2xl p-6 text-left flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                        <Award className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-medium text-slate-400">
                        {isAttached ? 'Attached' : cert.statusLabel}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-400">{cert.domain}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-800/70 pt-4 text-xs font-medium text-blue-400">
                    <span>{isAttached ? 'View Certificate' : 'Attach Certificate / Link'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* CONTACT SECTION                                                      */}
      {/* -------------------------------------------------------------------- */}
      <section id="contact" className="py-20 sm:py-24 border-t border-slate-800/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-blue-400">06 · Get In Touch</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Contact
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Open to internships, software engineering collaborations, AI/ML discussions, and student developer initiatives.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Details */}
            <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-xl font-bold text-white">
                    {PERSONAL_INFO.fullName}
                  </h3>
                  <button
                    type="button"
                    onClick={() => onOpenLinksModal()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-blue-500/60 hover:text-white transition-colors cursor-pointer"
                  >
                    <Settings2 className="h-3.5 w-3.5 text-blue-400" />
                    <span>Edit Links</span>
                  </button>
                </div>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-4 w-4 text-blue-400 shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-slate-400">Location</p>
                      <p className="mt-0.5 text-sm font-medium text-slate-200">
                        {PERSONAL_INFO.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-4 w-4 text-blue-400 shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-slate-400">Email</p>
                      {customLinks.email ? (
                        <a
                          href={`mailto:${customLinks.email}`}
                          className="mt-0.5 block text-sm font-medium text-blue-300 hover:text-blue-200 break-all"
                        >
                          {customLinks.email}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenLinksModal('email')}
                          className="mt-0.5 text-sm text-slate-400 hover:text-blue-300 underline decoration-slate-700 underline-offset-4 cursor-pointer"
                        >
                          Email contact placeholder (click to add)
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Linkedin className="mt-0.5 h-4 w-4 text-violet-400 shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-slate-400">LinkedIn</p>
                      {customLinks.linkedin ? (
                        <a
                          href={customLinks.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-300 hover:text-blue-200 break-all"
                        >
                          <span>View LinkedIn Profile</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenLinksModal('linkedin')}
                          className="mt-0.5 text-sm text-slate-400 hover:text-blue-300 underline decoration-slate-700 underline-offset-4 cursor-pointer"
                        >
                          LinkedIn profile link placeholder (click to add)
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Github className="mt-0.5 h-4 w-4 text-slate-300 shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-slate-400">GitHub</p>
                      {customLinks.github ? (
                        <a
                          href={customLinks.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-300 hover:text-blue-200 break-all"
                        >
                          <span>View GitHub Profile</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenLinksModal('github')}
                          className="mt-0.5 text-sm text-slate-400 hover:text-blue-300 underline decoration-slate-700 underline-offset-4 cursor-pointer"
                        >
                          GitHub profile link placeholder (click to add)
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-800/80 pt-5 text-xs text-slate-400">
                {PERSONAL_INFO.college}
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
              {formSubmitted ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/20 text-blue-400">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    Message Ready
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                    Thank you, {formData.name}. Your inquiry regarding &ldquo;{formData.subject}&rdquo; has been prepared.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    {customLinks.email && (
                      <a
                        href={`mailto:${customLinks.email}?subject=${encodeURIComponent(
                          formData.subject
                        )}&body=${encodeURIComponent(
                          `From: ${formData.name} (${formData.email})\n\n${formData.message}`
                        )}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Open in Email App</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-blue-500/60 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-medium text-slate-300">Name</span>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="text-xs font-medium text-slate-300">Email</span>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-xs font-medium text-slate-300">Subject</span>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, subject: e.target.value }))
                      }
                      placeholder="Project collaboration, internship, or inquiry"
                      className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-slate-300">Message</span>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Write your message here..."
                      className="mt-1.5 w-full resize-y rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-violet-500 focus:outline-none"
                    />
                  </label>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-rose-400">
                      {formError}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:from-blue-500 hover:to-violet-500 transition-all cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* FOOTER                                                               */}
      {/* -------------------------------------------------------------------- */}
      <footer className="border-t border-slate-800/80 bg-[#03050D] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:text-left sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-sm font-semibold text-white">
              Designed &amp; Developed by Himanshu Sekhar Sahoo
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Building Today, Innovating Tomorrow.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                customLinks.github
                  ? window.open(customLinks.github, '_blank', 'noopener,noreferrer')
                  : onOpenLinksModal('github')
              }
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-blue-500/60 hover:text-white transition-colors cursor-pointer"
            >
              <Github className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                customLinks.linkedin
                  ? window.open(customLinks.linkedin, '_blank', 'noopener,noreferrer')
                  : onOpenLinksModal('linkedin')
              }
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-violet-500/60 hover:text-white transition-colors cursor-pointer"
            >
              <Linkedin className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                customLinks.email
                  ? (window.location.href = `mailto:${customLinks.email}`)
                  : onOpenLinksModal('email')
              }
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-blue-500/60 hover:text-white transition-colors cursor-pointer"
            >
              <Mail className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 min-h-[40px] rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-blue-500/60 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5 text-blue-400" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
