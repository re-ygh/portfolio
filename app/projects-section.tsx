import { ClientButton } from "./client-button";
import { useMemo, useState } from "react";
import { copy, type Lang } from "./copy";
import { getProjects } from "./projects";
import ProjectGallery from "./project-gallery";
import ProjectActions from "./project-actions";
export function Projects({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [filter, setFilter] = useState("all");
  const { items, academicItems } = useMemo(() => getProjects(lang), [lang]);
  const visible = items.filter((p) => filter === "all" || p.category === filter);
  return (
    <section className="section wrap" id="projects">
      <div className="section-heading">
        <div>
          <small>{t.projects}</small>
          <h2>
            {t.projectsTitle}
            <br />
            <em>{t.projectsAccent}</em>
          </h2>
        </div>
        <p>{t.projectsSub}</p>
      </div>
      <div className="filters">
        {[
          ["all", t.all],
          ["product", t.product],
          ["frontend", t.frontend],
        ].map(([k, v]) => (
          <ClientButton
            key={k}
            aria-pressed={filter === k}
            className={filter === k ? "active" : ""}
            onClick={() => setFilter(k)}
          >
            {v}
          </ClientButton>
        ))}
      </div>
      <div className="project-grid">
        {visible.map((p, i) => {
          return (
            <article className="project-card glass" data-project={p.id} key={p.id}>
              <ProjectGallery project={p} lang={lang} number={i + 1} />
              <div className="project-info">
                <small>{p.type}</small>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="tags">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <ProjectActions project={p} lang={lang} />
              </div>
            </article>
          );
        })}
      </div>
      <div className="academic-section">
        <div className="academic-heading">
          <div>
            <small>{t.academicEyebrow}</small>
            <h3>{t.academicTitle}</h3>
          </div>
          <p>{t.academicSub}</p>
        </div>
        <div className="academic-grid">
          {academicItems.map((p, i) => (
            <article className="academic-card glass" data-project={p.id} key={p.id}>
              <div className="academic-meta">
                <span>{(i + 1).toLocaleString(lang, { minimumIntegerDigits: 2 })}</span>
                <span>{p.type}</span>
              </div>
              <h4>{p.name}</h4>
              <p>{p.desc}</p>
              <div className="tags">
                {p.stack.slice(0, 4).map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              <ProjectActions project={p} lang={lang} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
