import { ArrowUpRight, CalendarDays, X } from "lucide-react";
import { cta } from "../data/copy";
import { site } from "../config/site";
import { track, events } from "../lib/analytics";

/**
 * One case-study dialog per project, rendered from `src/data/projects.js`.
 *
 * They are rendered up front rather than mounted on demand, so the full
 * case-study text is in the prerendered HTML and Google can read it without
 * running JavaScript (spec item 12). `<dialog showModal()>` supplies the focus
 * trap, Escape, and focus restoration to the card that opened it.
 *
 * Layout order is fixed by the brief: title → summary → The Problem →
 * What I Built → Tech → Result → CTA. A project with no Result hides that
 * section instead of showing placeholder text.
 */
export default function CaseStudyModal({ project, registerRef, onClose }) {
  const dialogId = `case-${project.slug}`;
  const titleId = `${dialogId}-title`;
  const close = () => registerRef.current?.get(project.slug)?.close();

  return (
    <dialog
      className="case-study-dialog"
      id={dialogId}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      ref={(node) => {
        if (node) registerRef.current.set(project.slug, node);
        else registerRef.current.delete(project.slug);
      }}
      onClose={onClose}
      onClick={(event) => {
        if (event.target.id === dialogId) close();
      }}
    >
      <article className="case-study">
        <header className="case-study-header">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" /> {project.category}
            </p>
            <h2 id={titleId}>{project.name}</h2>
            <p className="case-study-summary">{project.summary}</p>
          </div>
          <button
            className="intro-video-close"
            type="button"
            aria-label={`Close the ${project.name} case study`}
            onClick={close}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {project.image && (
          <img
            className="case-study-image"
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            loading="lazy"
            decoding="async"
          />
        )}

        <div className="case-study-body">
          <section className="case-study-block">
            <h3>The Problem</h3>
            <p>{project.problem}</p>
          </section>

          <section className="case-study-block">
            <h3>What I Built</h3>
            <ul>
              {project.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="case-study-block">
            <h3>Tech</h3>
            <div className="project-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </section>

          {project.result && (
            <section className="case-study-block">
              <h3>Result</h3>
              <p>{project.result}</p>
            </section>
          )}
        </div>

        <footer className="case-study-footer">
          <a
            className="button button-primary"
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track(events.bookCall, { location: `case-study:${project.name}` })
            }
          >
            <CalendarDays size={18} aria-hidden="true" />
            {cta.pitch}
          </a>
          {project.ctaLink && (
            <a
              className="button button-outline"
              href={project.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit {project.name}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
          <button className="button button-ghost" type="button" onClick={close}>
            Close
          </button>
        </footer>
      </article>
    </dialog>
  );
}
