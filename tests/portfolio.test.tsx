import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { portfolioData } from '../src/data/portfolio';
import { deriveProjectFilters, filterProjects } from '../src/lib/projects';
import {
  getWeb3FormsConfig,
  submitContactInquiry,
  validateContactForm,
} from '../src/lib/contact';
import { Header } from '../src/components/layout/Header';
import { GridInspectorOverlay } from '../src/components/ui/GridInspectorOverlay';
import { XRayDesk } from '../src/components/ui/XRayDesk';
import { ProjectIllustration } from '../src/components/ui/ProjectIllustration';
import { Hero } from '../src/sections/Hero';
import { Projects } from '../src/sections/Projects';
import { Skills } from '../src/sections/Skills';
import { Experience } from '../src/sections/Experience';
import { About } from '../src/sections/About';
import { Contact } from '../src/sections/Contact';
import { ProjectCaseStudyModal } from '../src/components/ui/ProjectCaseStudyModal';
import App from '../src/App';

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.classList.remove('dark');
});

describe('Editorial portfolio data & Hero', () => {
  it('publishes only the two verified resume projects, open availability copy, and X-Ray desk', () => {
    expect(portfolioData.projects).toHaveLength(2);
    expect(portfolioData.projects.map((p) => p.title)).toEqual([
      'Box-office Buddies',
      'Assignment Management System',
    ]);

    render(
      <Hero
        profile={portfolioData.profile}
        resumeUrl="/Pranay_Patel_Resume.pdf"
        inspectMode={false}
      />,
    );
    expect(
      screen.getByText('I build web applications with Angular, ASP.NET Core, and SQL.'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Open to Full-Stack and Frontend Developer roles'),
    ).toBeInTheDocument();
    expect(document.querySelector('canvas')).toBeNull();
    expect(
      screen.getByRole('button', { name: /Hold \/ Toggle X-Ray/i }),
    ).toBeInTheDocument();
  });

  it('hides redundant filter tabs when only one category exists and derives tabs when multiple exist', () => {
    expect(deriveProjectFilters(portfolioData.projects)).toEqual([]);

    const expanded = [
      ...portfolioData.projects,
      {
        ...portfolioData.projects[0],
        id: 'extra-ui',
        title: 'UI System',
        category: 'Frontend & UI' as const,
      },
    ];
    expect(deriveProjectFilters(expanded)).toEqual([
      'All Work',
      'Full-Stack',
      'Frontend & UI',
    ]);
    expect(filterProjects(expanded, 'Frontend & UI')).toHaveLength(1);
  });
});

describe('Theme toggle, Grid Inspector, and X-Ray Desk upgrades', () => {
  it('toggles monochrome Dark Mode and persists preference in localStorage', () => {
    render(<App />);
    const themeBtn = screen.getByRole('button', { name: /Switch to dark mode/i });
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    fireEvent.click(themeBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem('portfolio-theme')).toBe('dark');
    expect(
      screen.getByRole('button', { name: /Switch to light mode/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Switch to light mode/i }));
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(window.localStorage.getItem('portfolio-theme')).toBe('light');
  });

  it('respects system dark preference on first visit when no localStorage entry exists', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-color-scheme: dark)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    try {
      render(<App />);
      expect(document.documentElement.classList.contains('dark')).toBe(true);
      expect(
        screen.getByRole('button', { name: /Switch to light mode/i }),
      ).toBeInTheDocument();
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it('renders Grid Inspector overlay and all section component badges when Inspect is toggled ON', () => {
    const onToggleTheme = vi.fn();
    const onToggleInspect = vi.fn();
    render(
      <>
        <GridInspectorOverlay enabled={true} />
        <Header
          brandName="Pranay Patel"
          resumeUrl="/Pranay_Patel_Resume.pdf"
          theme="light"
          onToggleTheme={onToggleTheme}
          inspectMode={true}
          onToggleInspect={onToggleInspect}
        />
        <Hero
          profile={portfolioData.profile}
          resumeUrl="/Pranay_Patel_Resume.pdf"
          inspectMode={true}
        />
        <Projects
          projects={portfolioData.projects}
          inspectMode={true}
          onOpenProject={vi.fn()}
        />
        <Skills
          categories={portfolioData.skillCategories}
          projects={portfolioData.projects}
          experience={portfolioData.experience}
          selectedSkill={null}
          inspectMode={true}
          onSelectSkill={vi.fn()}
          onOpenProject={vi.fn()}
        />
        <Experience
          experience={portfolioData.experience}
          education={portfolioData.education}
          inspectMode={true}
        />
        <About profile={portfolioData.profile} inspectMode={true} />
        <Contact profile={portfolioData.profile} inspectMode={true} />
      </>,
    );

    expect(
      screen.getByRole('button', { name: /Toggle layout grid inspector/i }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('<Hero />')).toBeInTheDocument();
    expect(screen.getByText('<ProjectGrid />')).toBeInTheDocument();
    expect(screen.getByText('<TechStack />')).toBeInTheDocument();
    expect(screen.getByText('<Experience />')).toBeInTheDocument();
    expect(screen.getByText('<About />')).toBeInTheDocument();
    expect(screen.getByText('<Contact />')).toBeInTheDocument();
  });

  it('reveals full X-Ray blueprint on toggle and links hotspots to #projects and #experience', () => {
    const { container } = render(<XRayDesk />);
    const xrayLayer = container.querySelector('[data-xray-state]');
    expect(xrayLayer).toHaveAttribute('data-xray-state', 'off');

    const toggleBtn = screen.getByRole('button', { name: /Hold \/ Toggle X-Ray/i });
    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'true');
    expect(xrayLayer).toHaveAttribute('data-xray-state', 'full');

    const monitorLink = screen.getByRole('link', {
      name: /Monitor hotspot: jump to Selected Projects/i,
    });
    const notebookLink = screen.getByRole('link', {
      name: /Notebook hotspot: jump to Experience and Education/i,
    });
    expect(monitorLink).toHaveAttribute('href', '#projects');
    expect(notebookLink).toHaveAttribute('href', '#experience');
  });
});

describe('Projects & accessible case study dialog', () => {
  it('renders View Case Study buttons and dismisses modal via Escape', () => {
    const onOpen = vi.fn();
    render(
      <Projects
        projects={portfolioData.projects}
        inspectMode={false}
        onOpenProject={onOpen}
      />,
    );

    const buttons = screen.getAllByRole('button', { name: /View Case Study/i });
    expect(buttons).toHaveLength(2);
    fireEvent.click(buttons[0]);
    expect(onOpen).toHaveBeenCalledWith(portfolioData.projects[0]);

    const onClose = vi.fn();
    render(
      <ProjectCaseStudyModal
        project={portfolioData.projects[0]}
        onClose={onClose}
      />,
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('renders imageUrl at 16:10 with object-cover object-top and falls back to wireframe on error', () => {
    const projectWithImage = {
      ...portfolioData.projects[0],
      imageUrl: '/images/boxoffice-buddies.png',
    };

    render(<ProjectIllustration project={projectWithImage} />);
    const img = screen.getByRole('img', {
      name: /Box-office Buddies application screenshot/i,
    });
    expect(img).toHaveAttribute('src', '/images/boxoffice-buddies.png');
    expect(img.className).toContain('object-cover');
    expect(img.className).toContain('object-top');

    fireEvent.error(img);
    expect(
      screen.getByText('Wireframe Diagram'),
    ).toBeInTheDocument();
  });
});

describe('Interactive Technical Stack', () => {
  it('selects a skill and displays matching projects and roles', () => {
    const onSelectSkill = vi.fn();
    const onOpenProject = vi.fn();
    const aspNetSkill = portfolioData.skillCategories[1].skills[0];

    render(
      <Skills
        categories={portfolioData.skillCategories}
        projects={portfolioData.projects}
        experience={portfolioData.experience}
        selectedSkill={aspNetSkill}
        inspectMode={false}
        onSelectSkill={onSelectSkill}
        onOpenProject={onOpenProject}
      />,
    );

    expect(screen.getByText('Assignment Management System')).toBeInTheDocument();
    expect(
      screen.getByText(/\.NET with Angular Developer Trainee/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(onSelectSkill).toHaveBeenCalledWith(null);
  });
});

describe('Web3Forms contact validation & submission', () => {
  it('validates name, email, and message fields', () => {
    const errors = validateContactForm({ name: 'A', email: 'bad', message: 'short' });
    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.message).toBeDefined();
  });

  it('reports unconfigured Web3Forms key honestly', async () => {
    const config = getWeb3FormsConfig({ VITE_WEB3FORMS_ACCESS_KEY: '' });
    expect(config.isConfigured).toBe(false);

    const result = await submitContactInquiry(
      {
        name: 'Hiring Manager',
        email: 'hiring@example.com',
        message: 'Interested in discussing a developer role.',
      },
      config,
    );
    expect(result.ok).toBe(false);
    expect(result.status).toBe('unconfigured');
  });

  it('submits via fetch to Web3Forms and handles success and failure', async () => {
    const config = getWeb3FormsConfig({ VITE_WEB3FORMS_ACCESS_KEY: 'test-public-key' });
    expect(config.isConfigured).toBe(true);

    const okFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    }) as unknown as typeof fetch;

    const okResult = await submitContactInquiry(
      {
        name: 'Hiring Manager',
        email: 'hiring@example.com',
        message: 'Interested in discussing a developer role.',
      },
      config,
      okFetch,
    );
    expect(okResult.ok).toBe(true);
    expect(okResult.status).toBe('success');

    const failFetch = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ message: 'Invalid access key' }),
    }) as unknown as typeof fetch;

    const failResult = await submitContactInquiry(
      {
        name: 'Hiring Manager',
        email: 'hiring@example.com',
        message: 'Interested in discussing a developer role.',
      },
      config,
      failFetch,
    );
    expect(failResult.ok).toBe(false);
    expect(failResult.status).toBe('error');
    expect(failResult.message).toContain('Invalid access key');
  });
});
