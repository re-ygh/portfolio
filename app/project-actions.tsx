import { ClientButton } from "./client-button";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Github, LockKeyhole, X } from "lucide-react";
import ProjectGallery, { type Screenshot } from "./project-gallery";
import type { StudyId } from "./case-study";

const CaseStudy = lazy(() => import("./case-study"));

type Project = {
  id: StudyId;
  name: string;
  stack: readonly string[];
  repo: string | null;
  url?: string;
  gallery?: Screenshot[];
};
type Props = { project: Project; lang: "en" | "fa" };

function PrivateSource({ live, fa }: { live: boolean; fa: boolean }) {
  const lock = useRef<SVGSVGElement>(null);
  const [attempt, setAttempt] = useState(0);
  const note = live
    ? (fa ? "مخزن خصوصی · محصول فعال و عمومی" : "Private repo · Live public app")
    : (fa ? "کد منبع خصوصی" : "Private source code");

  useEffect(() => {
    if (!attempt) return;
    const timer = window.setTimeout(() => setAttempt(0), 1800);
    return () => window.clearTimeout(timer);
  }, [attempt]);

  function explain() {
    setAttempt(value => value + 1);
    const icon = lock.current;
    if (!icon || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    icon.getAnimations().forEach(animation => animation.cancel());
    icon.animate([
      { transform: "scale(1)" },
      { transform: "scale(1.35) rotate(-16deg)" },
      { transform: "scale(1.35) rotate(15deg)" },
      { transform: "scale(1.28) rotate(-12deg)" },
      { transform: "scale(1.18) rotate(8deg)" },
      { transform: "scale(1)" },
    ], { duration: 480, easing: "ease-in-out" });
  }

  return (
    <ClientButton className="private-source" data-feedback={attempt > 0} onClick={explain}>
      <LockKeyhole ref={lock} size={15} aria-hidden="true" />
      <span>
        {fa ? "کد منبع" : "Source code"}
        <small aria-live="polite" aria-atomic="true">
          <span>{note}</span>
          {attempt > 0 && <span>{fa ? "کد در دسترس عموم نیست" : "Source access is private"}</span>}
        </small>
      </span>
    </ClientButton>
  );
}

function ProjectLinks({ project, lang }: Props) {
  const fa = lang === "fa";
  return (
    <>
      {project.url && <a
        aria-label={fa ? "مشاهده نسخه آنلاین " + project.name : "View live site for " + project.name}
        href={project.url} target="_blank" rel="noreferrer"
      >
        {fa ? "مشاهده نسخه آنلاین" : "View live site"} <ExternalLink size={12} aria-hidden="true" />
      </a>}
      {project.repo
        ? <a
            aria-label={fa ? "کد منبع " + project.name : "Source code for " + project.name}
            href={project.repo} target="_blank" rel="noreferrer"
          >
            {fa ? "کد منبع" : "Source code"} <Github size={13} aria-hidden="true" />
          </a>
        : <PrivateSource live={!!project.url} fa={fa} />}
    </>
  );
}

function StudyDialog({ project, lang, dismiss }: Props & { dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const fa = lang === "fa";

  useEffect(() => {
    const panel = dialog.current!;
    panel.showModal();
    return () => panel.close();
  }, []);

  return (
    <dialog ref={dialog} className="study-dialog" aria-labelledby="study-title"
      onClose={event => { if (!event.currentTarget.open) dismiss(); }}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <div className="study-panel">
        <header className="study-header">
          <div>
            <small>{fa ? "مطالعهٔ موردی" : "Case study"}</small>
            <h2 id="study-title">{project.name}</h2>
          </div>
          <button type="button" className="study-close" aria-label={fa ? "بستن" : "Close case study"}
            onClick={() => dialog.current?.close()}><X size={19} /></button>
        </header>
        <div className="study-scroll" tabIndex={0} role="region" aria-labelledby="study-title">
          {project.gallery && <ProjectGallery project={{...project, gallery: project.gallery}} lang={lang} />}
          <Suspense fallback={<p className="study-loading" role="status">
            {fa ? "در حال بارگذاری مطالعهٔ موردی…" : "Loading case study…"}
          </p>}>
            <CaseStudy id={project.id} lang={lang} />
          </Suspense>
          <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
          <div className="project-links"><ProjectLinks project={project} lang={lang} /></div>
        </div>
      </div>
    </dialog>
  );
}

export default function ProjectActions({ project, lang }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className={project.gallery ? "project-links" : "academic-links"}>
        <ClientButton className="study-trigger" aria-haspopup="dialog"
          aria-label={lang === "fa" ? "مشاهده مطالعهٔ موردی " + project.name : "View case study for " + project.name}
          onClick={() => setOpen(true)}>
          {lang === "fa" ? "مشاهده مطالعهٔ موردی" : "View case study"} <ArrowUpRight size={14} aria-hidden="true" />
        </ClientButton>
        <ProjectLinks project={project} lang={lang} />
      </div>
      {open && <StudyDialog project={project} lang={lang} dismiss={() => setOpen(false)} />}
    </>
  );
}
