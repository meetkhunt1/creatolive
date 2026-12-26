"use client";

import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import { inlineCta, projects, serviceFilters } from "@/lib/portfolio-content";

type ViewMode = "grid" | "list";

function InlineCtaStrip() {
  return (
    <aside className="pf-inline-cta">
      <div>
        <h2 className="pf-inline-cta__title">{inlineCta.title}</h2>
        <p className="pf-inline-cta__text">{inlineCta.text}</p>
      </div>
      <Link className="btn btn--primary btn--hero" href={inlineCta.ctaHref}>
        {inlineCta.ctaLabel}
      </Link>
    </aside>
  );
}

export default function ProjectArchive() {
  const [activeService, setActiveService] = useState<string>("All");
  const [view, setView] = useState<ViewMode>("grid");

  const filterOptions = useMemo(() => ["All", ...serviceFilters], []);

  const visible = useMemo(
    () =>
      activeService === "All"
        ? projects
        : projects.filter((project) => project.services.includes(activeService)),
    [activeService],
  );

  return (
    <section className="pf-archive section--full" aria-label="Project archive">
      <div className="container">
        <div className="pf-toolbar">
          <div className="pf-filters" role="group" aria-label="Filter projects by service">
            {filterOptions.map((option) => {
              const isActive = activeService === option;
              return (
                <button
                  key={option}
                  type="button"
                  className={`pf-filter${isActive ? " is-active" : ""}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveService(option)}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="pf-toolbar__right">
            <span className="pf-showing" aria-live="polite">
              Showing <b>{visible.length}</b> of {projects.length}
            </span>
            <div className="pf-view" role="group" aria-label="Layout view">
              <button
                type="button"
                className={view === "grid" ? "is-active" : ""}
                aria-pressed={view === "grid"}
                onClick={() => setView("grid")}
              >
                Grid
              </button>
              <button
                type="button"
                className={view === "list" ? "is-active" : ""}
                aria-pressed={view === "list"}
                onClick={() => setView("list")}
              >
                List
              </button>
            </div>
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="pf-empty">
            <p>No projects match that filter yet.</p>
            <button
              type="button"
              className="pf-filter is-active"
              onClick={() => setActiveService("All")}
            >
              Show All Projects
            </button>
          </div>
        ) : view === "grid" ? (
          <div className="pf-grid">
            {visible.map((project, index) => (
              <Fragment key={project.slug}>
                <article className="pf-card">
                  <Link href={`/project/${project.slug}`} className="pf-card__media">
                    <img
                      src={project.thumb}
                      alt={project.title}
                      loading="lazy"
                      width={1074}
                      height={900}
                    />
                  </Link>
                  <div className="pf-card__body">
                    <div className="pf-card__tags">
                      {project.services.slice(0, 3).map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <h2 className="pf-card__title">
                      <Link href={`/project/${project.slug}`}>{project.title}</Link>
                    </h2>
                  </div>
                </article>

                {(index + 1) % 4 === 0 && index + 1 < visible.length ? (
                  <InlineCtaStrip />
                ) : null}
              </Fragment>
            ))}
          </div>
        ) : (
          <ol className="pf-list">
            {visible.map((project, index) => (
              <li className="pf-list__row" key={project.slug}>
                <Link href={`/project/${project.slug}`} className="pf-list__link">
                  <span className="pf-list__idx">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="pf-list__title">{project.title}</span>
                  <span className="pf-list__tags">
                    {project.services.slice(0, 2).join(" · ")}
                  </span>
                  <span className="pf-list__arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
