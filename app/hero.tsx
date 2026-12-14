import { ClientButton } from "./client-button";
import { useRef, useState, useEffect } from "react";
import { Sparkles, Code2, Layers3, Pause, Play } from "lucide-react";
import { useOrbitalHero } from "./orbital-hero";
import type { Copy } from "./copy";
export function Hero({ t, rtl }: { t: Copy; rtl: boolean }) {
  useOrbitalHero();
  const [paused, setPaused] = useState(false);
  const tapTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(tapTimer.current), []);
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="availability-wrap">
            <ClientButton
              className={"eyebrow availability-badge" + (rtl ? " availability-badge-fa" : "")}
              onClick={(e) => {
                const wrap = e.currentTarget.parentElement;
                if (!wrap) return;
                wrap.classList.remove("bird-tap");
                void wrap.offsetWidth;
                wrap.classList.add("bird-tap");
                window.clearTimeout(tapTimer.current);
                tapTimer.current = window.setTimeout(() => wrap.classList.remove("bird-tap"), 720);
              }}
              aria-label={rtl ? "آماده همکاری ریموت" : "Available for remote opportunities"}
            >
              <span className="pulse availability-dot" />
              <span className="availability-text">{t.available}</span>
            </ClientButton>
            <span className="availability-bird-flight" aria-hidden="true">
              <svg className="availability-bird" viewBox="0 0 100 72">
                <g className="bird-tail">
                  <path d="M23 43 6 32 13 47 5 56 28 51Z" fill="currentColor" />
                  <path d="m22 44-9 12 18-5" fill="currentColor" opacity=".82" />
                </g>
                <path
                  className="bird-body"
                  d="M18 43c8-2 13-8 17-16 5-9 14-14 24-12 9 1 15 8 17 17-3 12-14 21-28 23-12 2-23-3-30-12Z"
                  fill="currentColor"
                />
                <g className="bird-wing">
                  <path d="M37 34C34 22 42 7 57 3c-2 12 3 23 15 29-10 8-24 10-35 2Z" fill="currentColor" />
                  <path
                    d="M42 31c4-9 11-17 20-22"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    opacity=".28"
                  />
                  <path
                    d="M43 34c7-5 14-8 22-8"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity=".18"
                  />
                </g>
                <path
                  d="M57 16c6-4 15-2 19 4 2 3 3 7 2 11-5 5-13 6-19 2-5-3-7-10-2-17Z"
                  fill="currentColor"
                />
                <circle cx="69" cy="19" r="2.1" fill="#241b18" />
                <circle cx="69.6" cy="18.3" r=".65" fill="#fff" opacity=".75" />
                <path
                  d="m43 53-2 7m9-7 1 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <path
                  d="m39 60-4 1m15-1 4 1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </div>
          <h1>
            {t.titleA}{" "}
            <br />
            {t.titleB} <span className="gradient">{t.titleC}</span>
          </h1>
          <p className="lead">{t.intro}</p>
          <div className="hero-buttons">
            <a className="btn primary" href="#projects">
              {t.work}
            </a>
            <a className="btn secondary" href="#contact">
              {t.contact}
            </a>
          </div>
          <div className="hero-stats">
            <div>
              <b>{t.focus}</b>
              <span>{t.focusSub}</span>
            </div>
            <div>
              <b>{t.build}</b>
              <span>{t.buildSub}</span>
            </div>
            <div>
              <b>{t.remote}</b>
              <span>{t.remoteSub}</span>
            </div>
          </div>
        </div>
        <div
          className="hero-art"
          role="group"
          aria-label={
            rtl ? "سیارهٔ متحرک و حلقه‌های مداری" : "Animated orbital planet with rotating horizontal rings"
          }
        >
          <div className="orbit orbit-one">
            <span className="orbit-satellite" />
          </div>
          <div className="orbit orbit-two">
            <span className="orbit-satellite" />
          </div>
          <div className="glass-sphere">
            <canvas className="planet-city-lights" aria-hidden="true" />
            <div className="sphere-shine" />
          </div>
          <div className="floating-chip chip-one glass">
            <Sparkles size={15} />
            <div>
              <b>{t.chipOne}</b>
              <small>{t.chipOneSub}</small>
            </div>
          </div>
          <div className="floating-chip chip-two glass">
            <Code2 size={15} />
            <div>
              <b>{t.chipTwo}</b>
              <small>{t.chipTwoSub}</small>
            </div>
          </div>
          <div className="floating-chip chip-three glass">
            <Layers3 size={15} />
            <div>
              <b>{t.chipThree}</b>
              <small>{t.chipThreeSub}</small>
            </div>
          </div>
        </div>
      </section>
      <div className="ticker" role="group" aria-label={rtl ? "حوزه‌های تخصصی" : "Areas of focus"}>
        <ClientButton
          className="ticker-toggle"
          aria-pressed={paused}
          aria-label={rtl ? "توقف حرکت نوار" : "Pause scrolling"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </ClientButton>
        <div className="ticker-track">
          <div className="ticker-sequence">
            {t.ticker.map((x, i) => (
              <span key={i}>
                {x}
                <i aria-hidden="true">✳</i>
              </span>
            ))}
          </div>
          <div className="ticker-sequence" aria-hidden="true">
            {t.ticker.map((x, i) => (
              <span key={i}>
                {x}
                <i aria-hidden="true">✳</i>
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
