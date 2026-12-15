import { useState, useMemo, useEffect } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  Gamepad2,
  Github,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECT_CATEGORIES, projects } from "@/data/projects";

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isGameDemo = project.demoLabel === "Play in Browser";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card border border-border shadow-2xl text-left"
        style={{ animation: "modalIn 0.22s ease-out both" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-background/85 text-foreground border border-border hover:border-primary hover:text-primary transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        <div
          className="relative w-full aspect-[16/9] max-h-72 overflow-hidden border-b border-border flex items-center justify-center"
          style={{ backgroundColor: project.imageBg || undefined }}
        >
          <img
            src={project.image}
            alt={project.title}
            className={`w-full h-full ${
              project.imageFit === "contain"
                ? "object-contain p-3"
                : "object-cover"
            }`}
            style={
              project.isPixelArt ? { imageRendering: "pixelated" } : undefined
            }
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card/90 to-transparent pointer-events-none" />
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {project.badge && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary text-white shadow">
                <Sparkles size={12} />
                {project.badge}
              </span>
            )}
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-background/85 text-foreground border border-border backdrop-blur-sm">
              {project.language}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <h3
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold text-foreground"
            >
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="text-sm sm:text-base font-medium text-primary">
                {project.subtitle}
              </p>
            )}
          </div>

          {project.metrics && project.metrics.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.metrics.map((metric) => (
                <span
                  key={metric}
                  className="px-3 py-1 text-xs font-semibold rounded-lg bg-primary/10 text-primary border border-primary/25"
                >
                  {metric}
                </span>
              ))}
            </div>
          )}

          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            {project.description}
          </p>

          {project.secondaryImage && (
            <figure className="space-y-2">
              <div className="rounded-xl overflow-hidden border border-border bg-black/40 p-2">
                <img
                  src={project.secondaryImage}
                  alt={project.secondaryImageCaption || project.title}
                  className="w-full h-auto object-contain rounded-lg"
                  style={
                    project.isPixelArt
                      ? { imageRendering: "pixelated" }
                      : undefined
                  }
                />
              </div>
              {project.secondaryImageCaption && (
                <figcaption className="text-xs text-muted-foreground">
                  {project.secondaryImageCaption}
                </figcaption>
              )}
            </figure>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground flex items-center gap-2">
                <Layers size={15} className="text-primary" />
                Architecture &amp; Engineering Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-2.5">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground flex items-center gap-2">
              <Code2 size={15} className="text-primary" />
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-border">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-primary text-white rounded-xl shadow-sm hover:opacity-90 transition-all"
              >
                {isGameDemo ? (
                  <Gamepad2 size={17} />
                ) : (
                  <ExternalLink size={16} />
                )}
                {project.demoLabel || "Live Demo"}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold border border-border rounded-xl hover:border-primary hover:bg-primary/10 transition-all"
              >
                <Github size={16} />
                View Source on GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const FlagshipCard = ({ project, index, onSelect }) => {
  const [hovered, setHovered] = useState(false);
  const isGameDemo = project.demoLabel === "Play in Browser";
  const maxVisibleTags = 5;
  const visibleTags = project.tags.slice(0, maxVisibleTags);
  const extraCount = project.tags.length - visibleTags.length;

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative bg-card/90 backdrop-blur-md rounded-xl overflow-hidden border border-zinc-900/20 hover:border-zinc-900/65 dark:border-red-500/25 dark:hover:border-red-500/65 shadow-md hover:shadow-xl hover:shadow-zinc-900/15 dark:hover:shadow-red-600/15 transition-all duration-500 hover:-translate-y-1 flex flex-col text-left"
      style={{
        animation: `fadeInUp 0.55s ease-out ${index * 0.1}s both`,
      }}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative w-full h-44 sm:h-48 overflow-hidden bg-muted flex items-center justify-center text-left cursor-pointer focus:outline-none"
        style={{ backgroundColor: project.imageBg || undefined }}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
            project.imageFit === "contain"
              ? "object-contain p-1.5"
              : "object-cover"
          }`}
          style={
            project.isPixelArt ? { imageRendering: "pixelated" } : undefined
          }
        />

        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 via-black/15 to-transparent pointer-events-none" />

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary text-white shadow-md">
            <Sparkles size={11} />
            {project.badge}
          </span>
        </div>

        <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-black/65 text-white border border-white/15 backdrop-blur-md">
          {project.language}
        </span>

        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-black/70 text-white border border-white/15 backdrop-blur-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <Layers size={11} />
          Architecture
        </span>
      </button>

      <div className="p-4 sm:p-5 flex flex-col flex-1 gap-3">
        <div className="space-y-0.5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left cursor-pointer"
          >
            <h3 className="text-xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary">
              {project.title}
            </h3>
          </button>
          <p className="text-xs font-medium text-primary/90 line-clamp-1">
            {project.subtitle}
          </p>
        </div>

        {project.metrics && (
          <div className="flex flex-wrap gap-1.5">
            {project.metrics.map((metric) => (
              <span
                key={metric}
                className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-primary/10 text-primary border border-primary/20"
              >
                {metric}
              </span>
            ))}
          </div>
        )}

        <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[11px] font-medium bg-secondary text-secondary-foreground rounded-full border border-border transition-colors duration-300 hover:border-primary/60"
            >
              {tag}
            </span>
          ))}
          {extraCount > 0 && (
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="px-2 py-0.5 text-[11px] font-semibold bg-primary/10 text-primary rounded-full border border-primary/25 hover:bg-primary/20 transition-colors cursor-pointer"
            >
              +{extraCount} more
            </button>
          )}
        </div>

        <div className="flex-1" />

        <div className="flex flex-wrap gap-2 pt-1">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold bg-primary text-white rounded-lg shadow-sm hover:opacity-90 hover:scale-[1.01] transition-all duration-300"
            >
              {isGameDemo ? (
                <Gamepad2 size={15} />
              ) : (
                <ExternalLink size={14} />
              )}
              {project.demoLabel || "Live Demo"}
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[100px] inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium border border-border rounded-lg hover:border-primary hover:bg-primary/10 transition-all duration-300"
            >
              <Github size={15} />
              GitHub
            </a>
          )}
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs sm:text-sm font-medium bg-secondary text-secondary-foreground border border-border rounded-lg hover:border-primary hover:text-primary transition-all duration-300 cursor-pointer"
          >
            <Layers size={14} />
            Details
          </button>
        </div>

        <div className="h-0.5 w-full bg-border rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-zinc-900 dark:bg-red-500 transition-all duration-700 ease-out"
            style={{ width: hovered ? "100%" : "0%" }}
          />
        </div>
      </div>
    </article>
  );
};

const ProjectCard = ({ project, index, onSelect }) => {
  const [hovered, setHovered] = useState(false);
  const isGameDemo = project.demoLabel === "Play in Browser";
  const maxVisibleTags = 5;
  const visibleTags = project.tags.slice(0, maxVisibleTags);
  const extraCount = project.tags.length - visibleTags.length;

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group bg-card/90 backdrop-blur-md rounded-xl overflow-hidden border border-zinc-900/15 hover:border-zinc-900/55 dark:border-red-500/20 dark:hover:border-red-500/55 shadow-md hover:shadow-xl hover:shadow-zinc-900/10 dark:hover:shadow-red-600/10 transition-all duration-500 hover:-translate-y-1 relative flex flex-col text-left"
      style={{
        animation: `fadeInUp 0.5s ease-out ${Math.min(index, 5) * 0.07}s both`,
      }}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative h-40 w-full overflow-hidden bg-muted flex items-center justify-center cursor-pointer focus:outline-none"
        style={{ backgroundColor: project.imageBg || undefined }}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
            project.imageFit === "contain"
              ? "object-contain p-3"
              : "object-cover"
          }`}
          style={
            project.isPixelArt ? { imageRendering: "pixelated" } : undefined
          }
        />

        {project.badge && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary text-white shadow">
            <Sparkles size={11} />
            {project.badge}
          </span>
        )}

        <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-black/65 text-white border border-white/15 backdrop-blur-sm">
          {project.language}
        </span>
      </button>

      <div className="p-4 flex flex-col flex-1 gap-2.5">
        <div className="space-y-0.5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left cursor-pointer"
          >
            <h3 className="text-lg font-bold text-foreground transition-colors duration-300 group-hover:text-primary leading-snug">
              {project.title}
            </h3>
          </button>
          {project.subtitle && (
            <p className="text-xs font-medium text-primary/85 line-clamp-1">
              {project.subtitle}
            </p>
          )}
        </div>

        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 text-xs font-medium bg-secondary text-secondary-foreground rounded-full border border-border transition-colors duration-300 hover:border-primary/60"
            >
              {tag}
            </span>
          ))}
          {extraCount > 0 && (
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="px-2.5 py-0.5 text-xs font-semibold bg-primary/10 text-primary rounded-full border border-primary/25 hover:bg-primary/20 transition-colors cursor-pointer"
            >
              +{extraCount}
            </button>
          )}
        </div>

        <div className="flex-1" />

        <div className="flex gap-2 pt-1">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium bg-primary text-white rounded-lg shadow-sm hover:opacity-90 hover:scale-[1.02] transition-all duration-300"
            >
              {isGameDemo ? (
                <Gamepad2 size={15} />
              ) : (
                <ExternalLink size={15} />
              )}
              {project.demoLabel || "Live Demo"}
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium border border-border rounded-lg hover:border-primary hover:bg-primary/10 hover:scale-[1.02] transition-all duration-300"
            >
              <Github size={15} />
              GitHub
            </a>
          )}
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`View details for ${project.title}`}
            title="Architecture & Details"
            className="inline-flex items-center justify-center px-2.5 py-2 text-xs font-medium bg-secondary text-secondary-foreground border border-border rounded-lg hover:border-primary hover:text-primary transition-all duration-300 cursor-pointer"
          >
            <Layers size={15} />
          </button>
        </div>

        <div className="h-0.5 w-full bg-border rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-zinc-900 dark:bg-red-500 transition-all duration-700 ease-out"
            style={{ width: hovered ? "100%" : "0%" }}
          />
        </div>
      </div>
    </article>
  );
};

export const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showMoreRepos, setShowMoreRepos] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    PROJECT_CATEGORIES.slice(1).forEach((cat) => {
      counts[cat] = projects.filter((p) => p.categories.includes(cat)).length;
    });
    return counts;
  }, []);

  const flagshipProjects = useMemo(
    () => projects.filter((p) => p.featured),
    []
  );

  // On "All": show projects with Live Demo on the page first; clicking "Ver más" expands code-only repos.
  const liveDemoGridProjects = useMemo(
    () => projects.filter((p) => !p.featured && Boolean(p.demoUrl)),
    []
  );

  const repoOnlyProjects = useMemo(
    () => projects.filter((p) => !p.featured && !p.demoUrl),
    []
  );

  const filteredCategoryProjects = useMemo(() => {
    if (activeCategory === "All") return [];
    const matching = projects.filter((p) =>
      p.categories.includes(activeCategory)
    );
    return [
      ...matching.filter((p) => Boolean(p.demoUrl)),
      ...matching.filter((p) => !p.demoUrl),
    ];
  }, [activeCategory]);

  const liveDemoTotal = useMemo(
    () => projects.filter((p) => Boolean(p.demoUrl)).length,
    []
  );

  return (
    <section
      id="projects"
      className="py-24 px-4 relative overflow-hidden"
    >
      {/* Subtle section boundary hairlines (Red in Dark, Black in Light) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-900/40 dark:via-red-600/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-zinc-900/40 dark:via-red-600/70 to-transparent"
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900/10 border border-zinc-900/30 text-zinc-900 dark:bg-red-500/12 dark:border-red-500/35 dark:text-red-400 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm">
            <Sparkles size={13} />
            GitHub Engineering Showcase
          </div>

          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className="text-primary">Projects</span>
          </h2>

          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Production full-stack systems, dual RAG AI copilots, serverless AWS
            architectures, security tooling, and C# / Godot game engineering
          </p>

          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-card/85 backdrop-blur-sm border border-border text-muted-foreground">
              <strong className="text-foreground">{liveDemoTotal}</strong> Live
              Demos
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-card/85 backdrop-blur-sm border border-border text-muted-foreground">
              <strong className="text-foreground">28</strong> Public GitHub Repos
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-card/85 backdrop-blur-sm border border-border text-muted-foreground">
              <strong className="text-foreground">450+</strong> Automated Tests
            </span>
          </div>
        </div>

        {/* Category filter */}
        <div className="flex justify-center mb-12 px-2">
          <div className="flex flex-wrap justify-center gap-2 bg-card/85 backdrop-blur-md rounded-2xl p-2 border border-zinc-900/20 dark:border-red-500/25 shadow-sm max-w-full">
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setShowMoreRepos(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-primary text-white shadow-md shadow-primary/20"
                      : "text-foreground/75 hover:text-foreground hover:bg-secondary/70"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-xs px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Spotlight (compact 2-column showcase on All) */}
        {activeCategory === "All" && flagshipProjects.length > 0 && (
          <div className="mb-12 max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-4 px-1">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-red-400 flex items-center gap-2">
                <Sparkles size={15} />
                Latest Flagship Releases
              </h3>
              <span className="text-xs text-muted-foreground hidden sm:inline">
                Click any project for architecture &amp; README highlights
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {flagshipProjects.map((project, index) => (
                <FlagshipCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        )}

        {/* Live Demos Grid (on All) */}
        {activeCategory === "All" ? (
          <>
            <div className="flex items-center gap-4 mb-6 px-1">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap">
                Live Demo Projects ({liveDemoGridProjects.length})
              </h3>
              <div className="h-px flex-1 bg-zinc-900/25 dark:bg-red-500/30" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
              {liveDemoGridProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>

            {/* Expandable Extra Repositories (Code-only projects shown on click) */}
            {showMoreRepos && repoOnlyProjects.length > 0 && (
              <div className="mb-10">
                <div className="flex items-center gap-4 mb-6 px-1">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap">
                    More Repositories ({repoOnlyProjects.length})
                  </h3>
                  <div className="h-px flex-1 bg-zinc-900/25 dark:bg-red-500/30" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {repoOnlyProjects.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                      onSelect={setSelectedProject}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Show More Repos Toggle */}
            {repoOnlyProjects.length > 0 && (
              <div className="text-center mb-12">
                <button
                  type="button"
                  onClick={() => setShowMoreRepos((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium bg-card/85 backdrop-blur-sm border border-border hover:border-zinc-900 hover:text-zinc-900 dark:hover:border-red-500 dark:hover:text-red-400 transition-all duration-300 shadow-sm cursor-pointer"
                >
                  {showMoreRepos ? (
                    <>
                      Show Fewer Repositories
                      <ChevronUp size={16} />
                    </>
                  ) : (
                    <>
                      See More Repositories (+{repoOnlyProjects.length})
                      <ChevronDown size={16} />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          /* Filtered Category Grid (Live Demos sorted first) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {filteredCategoryProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
            {filteredCategoryProjects.length === 0 && (
              <p className="col-span-full text-center text-muted-foreground py-8">
                No projects in this category yet.
              </p>
            )}
          </div>
        )}

        {/* GitHub CTA */}
        <div className="text-center pt-2">
          <a
            href="https://github.com/Davidcm2803?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="cosmic-button w-fit flex items-center mx-auto gap-2 group"
          >
            <Github size={18} />
            Explore All 28 Repositories on GitHub
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
