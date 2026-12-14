"use client";
import { useState, useEffect, useRef, useLayoutEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Send, Globe2, BriefcaseBusiness } from "lucide-react";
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

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  const [menu, setMenu] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const t = copy[lang],
    rtl = lang === "fa";
  useLayoutEffect(() => {
    try {
      if (localStorage.getItem("portfolio-lang") === "fa") setLang("fa");
      if (localStorage.getItem("portfolio-theme") === "light") setTheme("light");
    } catch {
      /* Keep defaults when preferences are unavailable. */
    }
  }, []);
  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
  }, [lang, rtl]);
  function switchLanguage() {
    const next = rtl ? "en" : "fa";
    setLang(next);
    remember("portfolio-lang", next);
  }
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
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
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
      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon">R.</span>
          <span>REZA YAGHOUBI</span>
        </a>
        <nav id="navigation" className={menu ? "nav-links open" : "nav-links"}>
          {t.nav.map((n, i) => (
            <a key={n} href={`#${navIds[i]}`} onClick={() => setMenu(false)}>
              {n}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="lang-btn" lang={rtl ? "en" : "fa"} onClick={switchLanguage}>
            {t.language}
          </button>
          <button
            ref={menuButton}
            aria-controls="navigation"
            aria-expanded={menu}
            className="icon-btn mobile-menu"
            onClick={() => setMenu(!menu)}
            aria-label={rtl ? "منو" : "Menu"}
          >
            {menu ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
        <ThemeCord rtl={rtl} theme={theme} setTheme={changeTheme} />
      </header>
      <main id="home">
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
                    <label key={s}>{s}</label>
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
              <a href="https://www.linkedin.com/in/reza-yaghoubi-81a761353/" target="_blank" rel="noreferrer">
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
              <a className="btn primary" href="https://t.me/Re_ygh" target="_blank" rel="noreferrer">
                <Send size={15} />
                Telegram
              </a>
              <a
                className="btn secondary"
                href="https://www.linkedin.com/in/reza-yaghoubi-81a761353/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
              <a className="btn secondary" href="https://github.com/re-ygh" target="_blank" rel="noreferrer">
                <Github size={15} />
                GitHub
              </a>
              <a className="btn secondary" href="mailto:yaghoubi13.reza83@gmail.com">
                <Mail size={15} />
                {t.email}
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} Reza Yaghoubi</span>
        <span>{t.footer}</span>
        <a href="mailto:yaghoubi13.reza83@gmail.com">yaghoubi13.reza83@gmail.com</a>
      </footer>
    </div>
  );
}
