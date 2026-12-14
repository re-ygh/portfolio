"use client";
import { ClientButton } from "./client-button";
import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { profiles } from "./site";
import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, FileText, Send, Globe2, BriefcaseBusiness } from "lucide-react";
import { Hero } from "./hero";
import { ThemeCord, type Theme } from "./theme-cord";
import { copy, type Lang } from "./copy";
import HologramPortrait from "./hologram-portrait";
import { Projects } from "./projects-section";
import { usePointerMotion } from "./pointer-motion";
import { useScrollMotion } from "./scroll-motion";

function remember(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Private browsing may disable storage. */
  }
}

export default function Portfolio({ lang }: { lang: Lang }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [menu, setMenu] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const t = copy[lang],
    rtl = lang === "fa";
  useLayoutEffect(() => {
    try {
      if (localStorage.getItem("portfolio-theme") === "light") setTheme("light");
    } catch {
      /* Keep defaults when preferences are unavailable. */
    }
  }, []);
  function changeTheme(next: Theme) {
    setTheme(next);
    remember("portfolio-theme", next);
  }
  useEffect(() => {
    if (!menu) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.querySelector("dialog[open]")) {
        setMenu(false);
        menuButton.current?.focus();
      }
    };
    const navigation = document.getElementById("navigation");
    navigation?.querySelector("a")?.focus({ preventScroll: true });
    const dismiss = ({ target }: Event) => {
      if (target instanceof Node && !navigation?.contains(target) && !menuButton.current?.contains(target)) {
        setMenu(false);
      }
    };
    window.addEventListener("keydown", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      window.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [menu]);
  usePointerMotion();
  useScrollMotion();
  const navIds = ["about", "experience", "projects", "skills", "education", "contact"];
  return (
    <div className={`site ${theme} ${rtl ? "rtl" : "ltr"}`} dir={rtl ? "rtl" : "ltr"}>
      <div className="backdrop">
        <div className="pointer-glow" />
      </div>
      <div className="ambient">
        <i />
        <i />
        <i />
      </div>
      <div className="grain" />
      <a className="skip-link" href="#home">{rtl ? "رفتن به محتوای اصلی" : "Skip to content"}</a>
      <header className="navbar">
        <a className="brand" href="#home" onClick={() => setMenu(false)}>
          <span className="brand-icon" aria-hidden="true">R</span>
          <span lang="en">REZA YAGHOUBI</span>
        </a>
        <nav id="navigation" className={menu ? "nav-links open" : "nav-links"}>
          {t.nav.map((n, i) => (
            <a key={n} href={`#${navIds[i]}`} onClick={() => setMenu(false)}>
              {n}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a
            className="lang-btn"
            href={rtl ? "/" : "/fa"}
            hrefLang={rtl ? "en" : "fa"}
            lang={rtl ? "en" : "fa"}
            onClick={(event) => {
              const section = Array.from(document.querySelectorAll("main > section[id]")).find((el) => {
                const box = el.getBoundingClientRect();
                return box.top <= innerHeight / 2 && box.bottom > innerHeight / 2;
              });
              event.currentTarget.hash = section?.id ?? "";
            }}
          >
            {t.language}
          </a>
          <ClientButton
            ref={menuButton}
            aria-controls="navigation"
            aria-expanded={menu}
            className="icon-btn mobile-menu"
            onClick={() => setMenu(!menu)}
            aria-label={rtl ? "منو" : "Menu"}
          >
            {menu ? <X size={17} /> : <Menu size={17} />}
          </ClientButton>
        </div>
        <ThemeCord rtl={rtl} theme={theme} setTheme={changeTheme} />
      </header>
      <main id="home" tabIndex={-1}>
        <Hero t={t} rtl={rtl} />
        <section className="section wrap" id="about">
          <div className="about-layout">
            <div className="about-content">
              <div className="section-heading about-heading">
                <small>{t.aboutLabel}</small>
                <h2>
                  {t.aboutTitle}
                  <br />
                  <em>{t.aboutAccent}</em>
                </h2>
              </div>
              <div className="about-grid">
                {t.aboutText.map((paragraph) => (
                  <p className="body-copy" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div className="about-visual">
              <HologramPortrait rtl={rtl} />
            </div>
          </div>
        </section>
        <section className="section wrap" id="experience">
          <div className="section-heading">
            <div>
              <small>{t.experience}</small>
              <h2>
                {t.experienceTitle}
                <br />
                <em>{t.experienceAccent}</em>
              </h2>
            </div>
            <p>{t.experienceSub}</p>
          </div>
          <div className="experience-grid">
            {t.jobs.map((j, i) => (
              <article className="experience-card glass" key={j[2] + "-" + j[1] + "-" + i}>
                <div className="job-index">0{i + 1}</div>
                <div className="job-content">
                  <small>{j[0]}</small>
                  <h3>{j[1]}</h3>
                  <b>{j[2]}</b>
                  <p>{j[3]}</p>
                </div>
                <ArrowUpRight className="job-arrow" size={17} />
              </article>
            ))}
          </div>
        </section>
        <Projects lang={lang} />
        <section className="section wrap" id="skills">
          <div className="section-heading">
            <div>
              <small>{t.skills}</small>
              <h2>
                {t.skillsTitle}
                <br />
                <em>{t.skillsAccent}</em>
              </h2>
            </div>
            <p>{t.skillsSub}</p>
          </div>
          <div className="skill-grid">
            {t.groups.map((g, i) => (
              <article className="skill-card glass" key={g[0]}>
                <span>0{i + 1} /</span>
                <h3>{g[0]}</h3>
                <div>
                  {g.slice(1).map((s) => (
                    <span key={s} dir="auto">{s}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="section wrap" id="education">
          <div className="section-heading">
            <div>
              <small>{t.education}</small>
              <h2>
                {t.educationTitle}
                <br />
                <em>{t.educationAccent}</em>
              </h2>
            </div>
            <p>{t.period}</p>
          </div>
          <div className="education-grid">
            <article className="education-card glass education-university-card">
              <Image
                className="education-university-logo"
                src="/university-guilan-logo.webp"
                alt={rtl ? "نشان دانشگاه گیلان" : "University of Guilan logo"}
                width={138}
                height={138}
              />
              <small>{t.degree}</small>
              <h3>{t.university}</h3>
              <span>{t.period}</span>
            </article>
            <article className="education-card glass">
              <Globe2 size={22} />
              <small>{t.languageTitle}</small>
              <h3>{t.persian}</h3>
              <h3>{t.english}</h3>
            </article>
            <article className="education-card glass">
              <BriefcaseBusiness size={22} />
              <small>{t.certs}</small>
              <p>{t.certText}</p>
              <a href={profiles.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={13} />
              </a>
            </article>
          </div>
        </section>
        <section className="section wrap" id="contact">
          <div className="contact-panel glass">
            <small>{t.contactLabel}</small>
            <h2>
              {t.contactTitle}
              <br />
              <em>{t.contactAccent}</em>
            </h2>
            <p>{t.contactText}</p>
            <div className="contact-actions">
              <a className="btn primary" href="mailto:yaghoubi13.reza83@gmail.com">
                <Mail size={15} />
                {t.email}
              </a>
              <a className="btn secondary" href={profiles.telegram} target="_blank" rel="noreferrer">
                <Send size={15} />
                Telegram
              </a>
              <a
                className="btn secondary"
                href={profiles.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
              <a className="btn secondary" href={profiles.github} target="_blank" rel="noreferrer">
                <Github size={15} />
                GitHub
              </a>
              <a className="btn secondary" href="/reza-yaghoubi-resume.pdf" target="_blank" rel="noreferrer">
                <FileText size={15} />
                {rtl ? "رزومهٔ انگلیسی (PDF)" : "Résumé (PDF)"}
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} Reza Yaghoubi</span>
        <span>{t.footer}</span>
        <a dir="ltr" href="mailto:yaghoubi13.reza83@gmail.com">yaghoubi13.reza83@gmail.com</a>
      </footer>
    </div>
  );
}
