import { useState, useEffect, useMemo } from 'react';
import { GithubIcon } from './Icons';
import projectsData from '../data/projects.json';
import pawProtectorImg from '../assets/dashboard.png';
import resourceBaseImg from '../assets/resource-base.png';
import autoDriveImg from '../assets/drive-auto-downloader.png';
import sqlWarehouseImg from '../assets/sql-warehouese.png';
import graphGeneratorImg from '../assets/graph-generator.png';
import igraphicsImg from '../assets/igraphics-project.png';
import unityGameImg from '../assets/unity-game.png';
import dockerInitImg from '../assets/docker-init.png'
import articulateImg from '../assets/articulate-ai.png';
import dlSprintImg from '../assets/dl-sprint.png';
import rxSenseImg from '../assets/rxsense.png';
import astroKriegImg from '../assets/astrokrieg.png';
import fahrenheitImg from '../assets/fahrenheit.png';

// Map project names to uploaded asset images (no entry = text placeholder)
const imageMap = {
  'Articulate AI': articulateImg,
  'DL Sprint 4.0 — Bengali ASR + Diarization': dlSprintImg,
  'RxSense': rxSenseImg,
  'AstroKrieg': astroKriegImg,
  'Fahrenheit': fahrenheitImg,
  'PawPal': pawProtectorImg,
  'Resource Base (Full Stack)': resourceBaseImg,
  'Auto Drive Downloader': autoDriveImg,
  'SQL Data Warehouse': sqlWarehouseImg,
  'Post and Graph Generator': graphGeneratorImg,
  'Java Project': igraphicsImg,
  'Unity Game Dev': unityGameImg,
  'Docker Init': dockerInitImg,
  'Node.js Template': graphGeneratorImg,
};

// Itch.io icon component
const ItchIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 245.371 220.736" fill="currentColor">
    <path d="M31.99 1.365C21.287 7.72.2 31.945 0 38.298v10.516C0 62.144 12.46 73.86 23.773 73.86c13.584 0 24.902-11.258 24.903-24.62 0 13.362 10.93 24.62 24.515 24.62 13.586 0 24.165-11.258 24.165-24.62 0 13.362 11.622 24.62 25.207 24.62h.002c13.586 0 24.165-11.258 24.165-24.62 0 13.362 11.622 24.62 25.207 24.62 13.585 0 24.515-11.258 24.515-24.62 0 13.362 11.32 24.62 24.903 24.62 11.313 0 23.773-11.714 23.773-25.046V38.298c-.2-6.354-21.287-30.58-31.988-36.933C180.118.197 157.056-.005 122.685 0c-34.37.003-81.228.54-90.697 1.365zm65.194 66.217a28.025 28.025 0 0 1-4.78 6.155c-5.128 5.014-12.157 8.122-19.906 8.122a28.482 28.482 0 0 1-19.948-8.126c-1.858-1.82-3.27-3.766-4.563-6.032l-.006.004c-1.292 2.27-3.092 4.215-4.954 6.037a28.5 28.5 0 0 1-19.948 8.12c-.934 0-1.906-.258-2.692-.528-1.092 11.372-1.553 22.24-1.716 30.164l-.002.045c-.02 4.024-.04 7.333-.06 11.93.21 23.86-2.363 77.334 10.52 90.473 19.964 4.655 56.7 6.775 93.555 6.788h.006c36.854-.013 73.59-2.133 93.554-6.788 12.883-13.14 10.31-66.614 10.52-90.474-.022-4.596-.04-7.905-.06-11.93l-.003-.045c-.162-7.926-.623-18.793-1.715-30.165-.786.27-1.757.528-2.692.528a28.5 28.5 0 0 1-19.948-8.12c-1.862-1.822-3.662-3.766-4.955-6.037l-.006-.004c-1.294 2.266-2.705 4.213-4.563 6.032a28.48 28.48 0 0 1-19.947 8.125c-7.748 0-14.778-3.11-19.906-8.123a28.025 28.025 0 0 1-4.78-6.155 27.99 27.99 0 0 1-4.736 6.155 28.49 28.49 0 0 1-19.95 8.124c-.27 0-.54-.012-.81-.02h-.007c-.27.008-.54.02-.813.02a28.49 28.49 0 0 1-19.95-8.123 27.992 27.992 0 0 1-4.736-6.155zm-20.486 26.49l-.002.01h.015c8.113.017 15.32 0 24.25 9.746 7.028-.737 14.372-1.105 21.722-1.094h.006c7.35-.01 14.694.357 21.723 1.094 8.93-9.747 16.137-9.73 24.25-9.746h.014l-.002-.01c3.833 0 19.166 0 29.85 30.007L210 165.244c8.504 30.624-2.723 31.373-16.727 31.4-20.768-.773-32.267-15.855-32.267-30.935-11.496 1.884-24.907 2.826-38.318 2.827h-.006c-13.412 0-26.823-.943-38.318-2.827 0 15.08-11.5 30.162-32.267 30.935-14.004-.027-25.23-.775-16.726-31.4L46.85 124.08C57.534 94.073 72.867 94.073 76.7 94.073zm45.985 23.582v.006c-.02.02-21.863 20.08-25.79 27.215l14.304-.573v12.474c0 .584 5.74.346 11.486.08h.006c5.744.266 11.485.504 11.485-.08v-12.474l14.304.573c-3.928-7.135-25.79-27.215-25.79-27.215v-.006l-.003.002z"/>
  </svg>
);

// Staggered entrance animation for project rows
const getRowAnimationConfig = (rowIndex) => {
  const baseDelay = 200;
  const stagger = 180;
  return {
    delay: baseDelay + rowIndex * stagger,
    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  };
};

const ProjectRow = ({ project, rowIndex }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [hoveredBox, setHoveredBox] = useState(null);
  const [descOpen, setDescOpen] = useState(false); // mobile only; desktop always shows it
  const rowConfig = getRowAnimationConfig(rowIndex);

  const repoLinks = useMemo(() => {
    if (Array.isArray(project.repoLinks) && project.repoLinks.length) return project.repoLinks;
    if (project.repoUrl) return [{ label: 'GitHub', url: project.repoUrl }];
    return [];
  }, [project.repoLinks, project.repoUrl]);

  const imageSrc = imageMap[project.projectName] || project.image;

  // Flat palette from the landing illustration; border is black via CSS
  const tagThemes = useMemo(
    () => [
      { bg: 'var(--color-mustard)', color: 'var(--color-ink)' },
      { bg: 'var(--color-lavender)', color: 'var(--color-ink)' },
      { bg: 'var(--color-orange)', color: 'var(--color-paper)' },
      { bg: 'var(--color-navy)', color: 'var(--color-paper)' },
      { bg: 'var(--color-paper)', color: 'var(--color-ink)' },
    ],
    []
  );

  // Per-box entrance timing: image → description → GitHub
  const boxDelays = {
    image: rowConfig.delay,
    desc: rowConfig.delay + 160,
    link: rowConfig.delay + 280,
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, rowConfig.delay);
    return () => clearTimeout(timer);
  }, [rowConfig.delay]);

  return (
    <div className="project-row">
      {/* Left Column - Image (50%) */}
      <div
        className={`project-box project-box--image ${hoveredBox === 0 ? 'glitter-active' : ''}`}
        onMouseEnter={() => setHoveredBox(0)}
        onMouseLeave={() => setHoveredBox(null)}
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateX(0)' : 'translateX(-26px)',
          transition: `opacity 0.55s ${rowConfig.easing}, transform 0.55s ${rowConfig.easing}`,
          transitionDelay: isVisible ? `${boxDelays.image}ms` : '0ms',
        }}
      >
        <div className="glitter-border-container">
          <div className={`glitter-point glitter-point-left ${hoveredBox === 0 ? 'active' : ''}`}></div>
          <div className={`glitter-point glitter-point-right ${hoveredBox === 0 ? 'active' : ''}`}></div>
        </div>
        {imageSrc && !imageError ? (
          <img
            src={imageSrc}
            alt={project.projectName}
            onError={() => setImageError(true)}
            className="project-box__img"
          />
        ) : (
          <div className="project-box__fallback">
            <span>{project.projectName}</span>
          </div>
        )}
      </div>

      {/* Right Column - Description + Link (50%) */}
      <div className="project-right-col">
        {/* Description Box (80%) */}
        <div
          className={`project-box project-box--desc ${hoveredBox === 1 ? 'glitter-active' : ''}`}
          onMouseEnter={() => setHoveredBox(1)}
          onMouseLeave={() => setHoveredBox(null)}
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(-24px)',
            transition: `opacity 0.55s ${rowConfig.easing}, transform 0.55s ${rowConfig.easing}`,
            transitionDelay: isVisible ? `${boxDelays.desc}ms` : '0ms',
          }}
        >
          <div className="glitter-border-container">
            <div className={`glitter-point glitter-point-left ${hoveredBox === 1 ? 'active' : ''}`}></div>
            <div className={`glitter-point glitter-point-right ${hoveredBox === 1 ? 'active' : ''}`}></div>
          </div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="project-box__title">{project.projectName}</h3>
            <button
              type="button"
              className={`desc-toggle md:hidden ${descOpen ? 'open' : ''}`}
              aria-expanded={descOpen}
              aria-label={descOpen ? 'Hide description' : 'Show description'}
              onClick={() => setDescOpen((v) => !v)}
            >
              ▾
            </button>
          </div>
          <p
            className={`project-box__text ${descOpen ? '' : 'hidden md:block'}`}
            dangerouslySetInnerHTML={{ __html: project.description }}
          />
          <div className="project-box__tags">
            {project.tags.map((tag, i) => {
              const theme = tagThemes[i % tagThemes.length];
              return (
                <span
                  key={i}
                  className="project-box__tag"
                  style={{ background: theme.bg, color: theme.color }}
                >
                  {tag}
                </span>
              );
            })}
          </div>
        </div>

        {/* Link Box (20%) */}
        <div
          className={`project-box project-box--link ${hoveredBox === 2 ? 'glitter-active' : ''}`}
          onMouseEnter={() => setHoveredBox(2)}
          onMouseLeave={() => setHoveredBox(null)}
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: `opacity 0.55s ${rowConfig.easing}, transform 0.55s ${rowConfig.easing}`,
            transitionDelay: isVisible ? `${boxDelays.link}ms` : '0ms',
          }}
        >
          <div className="glitter-border-container">
            <div className={`glitter-point glitter-point-left ${hoveredBox === 2 ? 'active' : ''}`}></div>
            <div className={`glitter-point glitter-point-right ${hoveredBox === 2 ? 'active' : ''}`}></div>
          </div>
          <div className="project-links">
            {repoLinks.map((link, idx) => {
              const isGitHub = link.label.toLowerCase().includes('github');
              const isItch = link.label.toLowerCase().includes('itch');
              return (
                <a
                  key={`${link.url}-${idx}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-box__link-btn"
                >
                  {isGitHub && <GithubIcon className="w-5 h-5" />}
                  {isItch && <ItchIcon className="w-5 h-5" />}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const categoryOptions = useMemo(() => ['Development', 'AI', 'ML'], []);

  const filteredProjects = useMemo(() => {
    if (!selectedCategories.length) return projectsData;
    return projectsData.filter((project) =>
      project.categories && project.categories.some((cat) => selectedCategories.includes(cat))
    );
  }, [selectedCategories]);

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const clearCategories = () => setSelectedCategories([]);

  return (
    <div className="projects-page">
      <div className="nb-dots" aria-hidden="true"></div>

      {/* Content */}
      <div className="projects-container">
        <div className="projects-header">
          <h1 className="projects-heading">My Projects</h1>
          <div className="projects-filter">
            <button
              type="button"
              className={`filter-toggle ${isFilterOpen ? 'active' : ''}`}
              aria-expanded={isFilterOpen}
              onClick={() => setIsFilterOpen((prev) => !prev)}
            >
              <span>Filter</span>
              <span className="filter-badge">{selectedCategories.length || 'All'}</span>
              <span className={`filter-chevron ${isFilterOpen ? 'open' : ''}`}>▾</span>
            </button>
            <div className={`filter-panel-wrapper ${isFilterOpen ? 'open' : 'closed'}`} aria-hidden={!isFilterOpen}>
              <div className="filter-panel filter-panel--categories">
                <div className="filter-options">
                  {categoryOptions.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`filter-chip filter-chip--vertical ${selectedCategories.includes(cat) ? 'active' : ''}`}
                      onClick={() => toggleCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="filter-actions">
                  <span className="filter-count">
                    {selectedCategories.length ? `${filteredProjects.length} shown` : `${projectsData.length} total`}
                  </span>
                  <button
                    type="button"
                    className="filter-clear"
                    onClick={clearCategories}
                    disabled={!selectedCategories.length}
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="projects-list">
          {filteredProjects.map((project, index) => (
            <ProjectRow key={project.projectName} project={project} rowIndex={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
