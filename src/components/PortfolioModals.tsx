import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Check,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Printer,
  Upload,
  X,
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

/* -------------------------------------------------------------------------- */
/* 1. Project Detail & Link Attachment Modal                                  */
/* -------------------------------------------------------------------------- */

interface ProjectModalProps {
  project: ProjectItem | null;
  links?: { github?: string; demo?: string };
  onClose: () => void;
  onSaveLinks: (projectId: string, github: string, demo: string) => void;
}

export function ProjectDetailModal({
  project,
  links,
  onClose,
  onSaveLinks,
}: ProjectModalProps) {
  const [githubInput, setGithubInput] = useState('');
  const [demoInput, setDemoInput] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (project) {
      setGithubInput(links?.github || '');
      setDemoInput(links?.demo || '');
      setSavedNotice(false);
    }
  }, [project, links]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveLinks(project.id, githubInput.trim(), demoInput.trim());
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#070B19] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950/80 border border-slate-700/80 text-slate-200 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
            <span className="font-mono text-blue-400">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.technologies.join(' · ')}</span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-2 font-display text-2xl font-bold text-white"
          >
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {project.detailedSummary}
          </p>

          {/* Active External Buttons if Supplied */}
          {(links?.github || links?.demo) && (
            <div className="mt-5 flex flex-wrap gap-3">
              {links?.github && (
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:border-blue-500 transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>Open Repository</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              )}
              {links?.demo && (
                <a
                  href={links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-colors"
                >
                  <Globe className="h-4 w-4" />
                  <span>Open Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}

          {/* Attach / Update Real Project URLs */}
          <form onSubmit={handleSave} className="mt-6 border-t border-slate-800/80 pt-5">
            <p className="text-xs font-semibold text-slate-200">
              Attach Project URLs
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Paste your real GitHub repository or live demo link below when ready.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs text-slate-400">GitHub Repository URL</span>
                <input
                  type="url"
                  value={githubInput}
                  onChange={(e) => setGithubInput(e.target.value)}
                  placeholder="https://github.com/username/repo"
                  className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs text-slate-400">Live Demo URL</span>
                <input
                  type="url"
                  value={demoInput}
                  onChange={(e) => setDemoInput(e.target.value)}
                  placeholder="https://your-demo-url.com"
                  className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:border-violet-500 focus:outline-none"
                />
              </label>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                {savedNotice ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-blue-400" />
                    <span>Links Saved</span>
                  </>
                ) : (
                  <span>Save Project Links</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Resume Modal (Upload PDF or Print Clean Summary)                        */
/* -------------------------------------------------------------------------- */

interface ResumeModalProps {
  open: boolean;
  resumeFile?: { name: string; dataUrl: string };
  onClose: () => void;
  onUploadResume: (file: { name: string; dataUrl: string }) => void;
}

export function ResumeModal({
  open,
  resumeFile,
  onClose,
  onUploadResume,
}: ResumeModalProps) {
  const resumeInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadResume({ name: file.name, dataUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#070B19] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h3
              id="resume-modal-title"
              className="font-display text-xl font-bold text-white"
            >
              Resume — {PERSONAL_INFO.fullName}
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              {PERSONAL_INFO.degree} · {PERSONAL_INFO.college}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Action Toolbar */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {resumeFile ? (
            <a
              href={resumeFile.dataUrl}
              download={resumeFile.name}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-colors"
            >
              <FileText className="h-4 w-4" />
              <span>Download {resumeFile.name}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 transition-colors cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save Resume as PDF</span>
            </button>
          )}

          <input
            ref={resumeInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="sr-only"
          />
          <button
            type="button"
            onClick={() => resumeInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-blue-500/60 transition-colors cursor-pointer"
          >
            <Upload className="h-4 w-4 text-blue-400" />
            <span>{resumeFile ? 'Replace Resume File' : 'Attach Your PDF Resume'}</span>
          </button>
        </div>

        {/* Structured Resume Summary Preview */}
        <div className="mt-6 space-y-5 rounded-xl border border-slate-800/80 bg-slate-950/60 p-5 text-sm">
          <div>
            <h4 className="font-display text-sm font-semibold text-blue-400">
              Education
            </h4>
            <p className="mt-1 font-medium text-white">{PERSONAL_INFO.degree}</p>
            <p className="text-xs text-slate-400">{PERSONAL_INFO.college}</p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-blue-400">
              Technical Skills
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {SKILLS.map((s) => s.name).join(' · ')}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-blue-400">
              Selected Projects
            </h4>
            <ul className="mt-1.5 space-y-1.5 text-xs text-slate-300">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <span className="font-semibold text-white">{p.title}:</span>{' '}
                  {p.shortDescription}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-blue-400">
              Community &amp; Leadership
            </h4>
            <p className="mt-1 text-xs text-slate-300">
              <span className="font-semibold text-white">
                {COMMUNITY_EXPERIENCE.role} — {COMMUNITY_EXPERIENCE.organization}:
              </span>{' '}
              {COMMUNITY_EXPERIENCE.description}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-blue-400">
              Certifications
            </h4>
            <p className="mt-1 text-xs text-slate-300">
              {CERTIFICATIONS.map((c) => c.title).join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Social / Contact Links Editor Modal                                     */
/* -------------------------------------------------------------------------- */

interface ProfileLinksModalProps {
  open: boolean;
  customLinks: CustomLinksState;
  focusField?: 'github' | 'linkedin' | 'email';
  onClose: () => void;
  onSave: (email: string, linkedin: string, github: string) => void;
}

export function ProfileLinksModal({
  open,
  customLinks,
  focusField,
  onClose,
  onSave,
}: ProfileLinksModalProps) {
  const [email, setEmail] = useState(customLinks.email);
  const [linkedin, setLinkedin] = useState(customLinks.linkedin);
  const [github, setGithub] = useState(customLinks.github);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const linkedinRef = useRef<HTMLInputElement | null>(null);
  const githubRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setEmail(customLinks.email);
      setLinkedin(customLinks.linkedin);
      setGithub(customLinks.github);
      const timer = window.setTimeout(() => {
        if (focusField === 'email') emailRef.current?.focus();
        else if (focusField === 'linkedin') linkedinRef.current?.focus();
        else if (focusField === 'github') githubRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(timer);
    }
  }, [open, customLinks, focusField]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(email.trim(), linkedin.trim(), github.trim());
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="links-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#070B19] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <h3 id="links-modal-title" className="font-display text-lg font-bold text-white">
            Connect Profile Links
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close links dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          Add your real contact email, LinkedIn, and GitHub profile URLs so portfolio buttons link directly to your accounts.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <label className="block">
            <span className="text-xs font-medium text-slate-300">Email Address</span>
            <input
              ref={emailRef}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-slate-300">LinkedIn Profile URL</span>
            <input
              ref={linkedinRef}
              type="url"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              placeholder="https://linkedin.com/in/your-profile"
              className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-slate-300">GitHub Profile URL</span>
            <input
              ref={githubRef}
              type="url"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              placeholder="https://github.com/your-username"
              className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-violet-500 focus:outline-none"
            />
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 cursor-pointer"
            >
              Save Links
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Certificate Placeholder & Attachment Modal                              */
/* -------------------------------------------------------------------------- */

interface CertificateModalProps {
  certificate: CertificationItem | null;
  attachment?: { url?: string; imageData?: string; label?: string };
  onClose: () => void;
  onSaveAttachment: (
    certId: string,
    data: { url?: string; imageData?: string; label?: string }
  ) => void;
}

export function CertificateModal({
  certificate,
  attachment,
  onClose,
  onSaveAttachment,
}: CertificateModalProps) {
  const [verifyUrl, setVerifyUrl] = useState('');
  const [imageData, setImageData] = useState<string | undefined>(undefined);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (certificate) {
      setVerifyUrl(attachment?.url || '');
      setImageData(attachment?.imageData);
    }
  }, [certificate, attachment]);

  useEffect(() => {
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certificate, onClose]);

  if (!certificate) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageData(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAttachment(certificate.id, {
      url: verifyUrl.trim() || undefined,
      imageData,
      label: imageData || verifyUrl.trim() ? 'Credential Attached' : undefined,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#070B19] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h3 id="cert-modal-title" className="font-display text-lg font-bold text-white">
                {certificate.title}
              </h3>
              <p className="text-xs text-slate-400">{certificate.domain}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/70">
          {imageData ? (
            <img
              src={imageData}
              alt={`${certificate.title} certificate`}
              referrerPolicy="no-referrer"
              className="max-h-64 w-full object-contain bg-slate-950"
            />
          ) : (
            <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
              <Award className="h-8 w-8 text-violet-400/80" />
              <p className="mt-3 font-display text-sm font-semibold text-slate-200">
                Certificate Placeholder
              </p>
              <p className="mt-1 max-w-xs text-xs text-slate-400">
                Upload a certificate image or add an official verification link below.
              </p>
            </div>
          )}
        </div>

        <form onSubmit={handleSave} className="mt-5 space-y-4">
          <div className="flex items-center gap-3">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="sr-only"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-blue-500/60 cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5 text-blue-400" />
              <span>{imageData ? 'Replace Certificate Image' : 'Upload Certificate Image'}</span>
            </button>
            {verifyUrl && (
              <a
                href={verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300"
              >
                <span>Open Link</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <label className="block">
            <span className="text-xs font-medium text-slate-300">
              Verification Link (Optional)
            </span>
            <input
              type="url"
              value={verifyUrl}
              onChange={(e) => setVerifyUrl(e.target.value)}
              placeholder="https://verification-url.example.com"
              className="mt-1 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-sm text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none"
            />
          </label>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 cursor-pointer"
            >
              Save Certificate
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
