import { useEffect, useState } from 'react';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import {
  CertificateModal,
  ProfileLinksModal,
  ProjectDetailModal,
  ResumeModal,
} from './components/PortfolioModals';
import PortfolioSections from './components/PortfolioSections';
import {
  CertificationItem,
  CustomLinksState,
  ProjectItem,
} from './data/portfolioData';

const STORAGE_KEY = 'himanshu_portfolio_custom_v1';

const DEFAULT_CUSTOM_STATE: CustomLinksState = {
  email: '',
  linkedin: '',
  github: '',
  projectUrls: {},
  certificateAttachments: {},
};

export default function App() {
  const [customLinks, setCustomLinks] = useState<CustomLinksState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_CUSTOM_STATE;
      return { ...DEFAULT_CUSTOM_STATE, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_CUSTOM_STATE;
    }
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificationItem | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [linksModalState, setLinksModalState] = useState<{
    open: boolean;
    focusField?: 'github' | 'linkedin' | 'email';
  }>({ open: false });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customLinks));
    } catch {
      // Ignore storage quota issues for large image uploads
    }
  }, [customLinks]);

  const handleSaveProjectLinks = (projectId: string, github: string, demo: string) => {
    setCustomLinks((prev) => ({
      ...prev,
      projectUrls: {
        ...prev.projectUrls,
        [projectId]: {
          github: github || undefined,
          demo: demo || undefined,
        },
      },
    }));
  };

  const handleSaveCertificate = (
    certId: string,
    data: { url?: string; imageData?: string; label?: string }
  ) => {
    setCustomLinks((prev) => ({
      ...prev,
      certificateAttachments: {
        ...prev.certificateAttachments,
        [certId]: data,
      },
    }));
  };

  const handleSaveProfileLinks = (email: string, linkedin: string, github: string) => {
    setCustomLinks((prev) => ({
      ...prev,
      email,
      linkedin,
      github,
    }));
  };

  const handleUploadResume = (file: { name: string; dataUrl: string }) => {
    setCustomLinks((prev) => ({
      ...prev,
      resumeFile: file,
    }));
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#040711] text-slate-100">
      <ParticleBackground />
      <Navbar />

      <main>
        <HeroSection
          customLinks={customLinks}
          onOpenResumeModal={() => setResumeModalOpen(true)}
          onOpenLinksModal={(focusField) =>
            setLinksModalState({ open: true, focusField })
          }
        />

        <PortfolioSections
          customLinks={customLinks}
          onSelectProject={(project) => setSelectedProject(project)}
          onSelectCertificate={(cert) => setSelectedCertificate(cert)}
          onOpenLinksModal={(focusField) =>
            setLinksModalState({ open: true, focusField })
          }
        />
      </main>

      <ProjectDetailModal
        project={selectedProject}
        links={selectedProject ? customLinks.projectUrls[selectedProject.id] : undefined}
        onClose={() => setSelectedProject(null)}
        onSaveLinks={handleSaveProjectLinks}
      />

      <ResumeModal
        open={resumeModalOpen}
        resumeFile={customLinks.resumeFile}
        onClose={() => setResumeModalOpen(false)}
        onUploadResume={handleUploadResume}
      />

      <ProfileLinksModal
        open={linksModalState.open}
        customLinks={customLinks}
        focusField={linksModalState.focusField}
        onClose={() => setLinksModalState({ open: false })}
        onSave={handleSaveProfileLinks}
      />

      <CertificateModal
        certificate={selectedCertificate}
        attachment={
          selectedCertificate
            ? customLinks.certificateAttachments[selectedCertificate.id]
            : undefined
        }
        onClose={() => setSelectedCertificate(null)}
        onSaveAttachment={handleSaveCertificate}
      />
    </div>
  );
}
