import { useCallback, useState } from 'react';
import { portfolioData } from './data/portfolio';
import { resolvePublicAssetUrl } from './lib/contact';
import { getProjectIdFromLocation, syncProjectUrl } from './lib/projects';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import type { ProjectItem, SkillItem } from './types/portfolio';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { ProjectCaseStudyModal } from './components/ui/ProjectCaseStudyModal';
import { GridInspectorOverlay } from './components/ui/GridInspectorOverlay';

const OBSERVED_SECTIONS = ['top', 'projects', 'stack', 'about', 'contact'] as const;

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSectionId = useActiveSection(OBSERVED_SECTIONS);
  const [inspectMode, setInspectMode] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(() => {
    const initialId = getProjectIdFromLocation(portfolioData.projects);
    return initialId
      ? portfolioData.projects.find((p) => p.id === initialId) ?? null
      : null;
  });

  const resumeUrl = resolvePublicAssetUrl(portfolioData.profile.resumeFileName);

  const handleToggleInspect = useCallback(() => {
    setInspectMode((prev) => !prev);
  }, []);

  const handleOpenProject = useCallback((project: ProjectItem) => {
    setActiveProject(project);
    syncProjectUrl(project.id);
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
    syncProjectUrl(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#F9F9F8] text-[#111111] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]">
      <GridInspectorOverlay enabled={inspectMode} />

      <Header
        brandName={portfolioData.profile.name}
        resumeUrl={resumeUrl}
        theme={theme}
        onToggleTheme={toggleTheme}
        inspectMode={inspectMode}
        onToggleInspect={handleToggleInspect}
        activeSectionId={activeSectionId}
      />

      <main id="main-content">
        <Hero
          profile={portfolioData.profile}
          resumeUrl={resumeUrl}
          inspectMode={inspectMode}
        />

        <Projects
          projects={portfolioData.projects}
          highlightedProjectIds={selectedSkill?.projectIds ?? []}
          inspectMode={inspectMode}
          onOpenProject={handleOpenProject}
        />

        <Skills
          categories={portfolioData.skillCategories}
          projects={portfolioData.projects}
          experience={portfolioData.experience}
          selectedSkill={selectedSkill}
          inspectMode={inspectMode}
          onSelectSkill={setSelectedSkill}
          onOpenProject={handleOpenProject}
        />

        <Experience
          experience={portfolioData.experience}
          education={portfolioData.education}
          highlightedExperienceIds={selectedSkill?.experienceIds ?? []}
          inspectMode={inspectMode}
        />

        <About profile={portfolioData.profile} inspectMode={inspectMode} />

        <Contact
          profile={portfolioData.profile}
          resumeUrl={resumeUrl}
          inspectMode={inspectMode}
        />
      </main>

      <Footer profile={portfolioData.profile} />

      <ProjectCaseStudyModal
        project={activeProject}
        onClose={handleCloseProject}
      />
    </div>
  );
}
