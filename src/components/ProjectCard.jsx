import { ArrowUpRight } from "lucide-react";
import { cta } from "../data/copy";

function ProjectCard({ project, index, total, onOpenCaseStudy }) {
  return (
    <article className="project-card">
      {project.image ? (
        <div className="project-visual project-visual-image">
          <img
            src={project.image}
            alt={project.imageAlt || `${project.name} project screenshot`}
            width={project.imageWidth || 960}
            height={project.imageHeight || 540}
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : (
        <div
          className={`project-visual visual-${project.color}`}
          role="img"
          aria-label={`${project.name} — ${project.category}`}
        >
          <span className="visual-top">
            <span>AF / SELECTED WORK</span>
            <span>
              {String(index + 1).padStart(2, "0")} —{" "}
              {String(total).padStart(2, "0")}
            </span>
          </span>
          <span className="visual-orbit" aria-hidden="true" />
          <span className="visual-name">
            {project.visualName || project.name}
          </span>
          <span className="visual-bottom">{project.category}</span>
        </div>
      )}
      <div className="project-content">
        <div className="project-head">
          <div>
            <span className="project-category">{project.category}</span>
            <h3>{project.name}</h3>
          </div>
          {project.ctaLink ? (
            <a
              className="project-link"
              href={project.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit the ${project.name} website (opens in a new tab)`}
            >
              <ArrowUpRight size={22} aria-hidden="true" />
            </a>
          ) : null}
        </div>
        <p>{project.description}</p>
        {project.technologies.length > 0 && (
          <div className="project-tags">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        )}
        {/*
          The link appears only once the case study has been approved, so a
          card never opens a half-written modal (spec item 12).
        */}
        {project.approved && (
          <button
            className="project-case-study"
            type="button"
            aria-haspopup="dialog"
            aria-controls={`case-${project.slug}`}
            onClick={() => onOpenCaseStudy?.(project.slug)}
          >
            {cta.caseStudy}
            <span className="visually-hidden"> for {project.name}</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
