import { ClientButton } from "./client-button";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";

export type Screenshot = { file: string; en: string; fa: string };

export const galleries = {
  uniapp: [
    { file: "home", en: "Semester overview", fa: "معرفی ترم تحصیلی" },
    { file: "courses", en: "Course cards", fa: "کارت‌های درس‌ها" },
    { file: "week", en: "Weekly timetable", fa: "برنامه هفتگی" },
    { file: "assignments", en: "Assignments and deadlines", fa: "تکلیف‌ها و مهلت تحویل" },
    { file: "focus", en: "Pomodoro timer", fa: "زمان‌سنج پومودورو" },
    { file: "dashboard", en: "Student dashboard", fa: "داشبورد دانشجو" },
  ],
  minewear: [
    { file: "home", en: "Storefront", fa: "صفحه اصلی فروشگاه" },
    { file: "categories", en: "Clothing categories", fa: "دسته‌بندی پوشاک" },
    { file: "catalog", en: "Product catalog and filters", fa: "فهرست و فیلتر محصولات" },
    { file: "product", en: "Sweatshirt color and size selection", fa: "انتخاب رنگ و سایز سویشرت" },
    { file: "favorites", en: "Saved products", fa: "محصولات نشان‌شده" },
  ],
  lifehq: [
    { file: "workspaces", en: "Five personal workspaces", fa: "پنج فضای کاری شخصی" },
    { file: "study", en: "Weekly study plan", fa: "تقسیم ساعت‌های مطالعه بین درس‌ها" },
    { file: "career", en: "Job application tracker", fa: "پیگیری فرصت‌های شغلی" },
    { file: "games", en: "Game library and filters", fa: "کتابخانه و فیلتر بازی‌ها" },
    { file: "welcome", en: "Life HQ home", fa: "صفحهٔ اصلی Life HQ" },
  ],
  amazon: [
    { file: "home", en: "Product grid", fa: "فهرست محصولات" },
    { file: "checkout", en: "Checkout and delivery options", fa: "تسویه‌حساب و انتخاب زمان تحویل" },
    { file: "orders", en: "Order history", fa: "تاریخچه سفارش‌ها" },
    { file: "tracking", en: "Package tracking", fa: "رهگیری مرسوله" },
  ],
  movieapp: [
    { file: "hero", en: "Movie search", fa: "جست‌وجوی فیلم" },
    { file: "catalog", en: "Popular movies", fa: "فیلم‌های محبوب" },
    { file: "series", en: "Harry Potter search results", fa: "نتایج جست‌وجوی هری پاتر" },
    { file: "results", en: "Batman search results", fa: "نتایج جست‌وجوی بتمن" },
  ],
  mobyar: [
    { file: "dashboard", en: "Store dashboard", fa: "داشبورد فروشگاه" },
    { file: "products", en: "Product inventory", fa: "موجودی محصولات" },
    { file: "services", en: "Service catalog", fa: "فهرست خدمات" },
    { file: "sales", en: "Sales orders", fa: "سفارش‌های فروش" },
    { file: "repairs", en: "Repair requests", fa: "درخواست‌های تعمیر" },
  ],
} satisfies Record<string, Screenshot[]>;

type GalleryProps = {
  project: { id: string; name: string; gallery: Screenshot[] };
  lang: "en" | "fa";
  number?: number;
};

export default function ProjectGallery({ project, lang, number }: GalleryProps) {
  const { id, name, gallery } = project;
  const rtl = lang === "fa";
  const count = gallery.length;
  // Keep a continuous angle across the last/first boundary, even on rapid clicks.
  const [turn, setTurn] = useState(0);
  const current = ((turn % count) + count) % count;
  const step = 360 / count;
  const radius = (56 / Math.tan(Math.PI / count)).toFixed(3) + "cqw";
  const viewer = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const move = (delta: number) => {
    setZoomed(false);
    setTurn((previous) => previous + delta);
  };
  const previous = rtl ? "تصویر قبلی" : "Previous screenshot";
  const next = rtl ? "تصویر بعدی" : "Next screenshot";
  const caption = gallery[current][lang];
  const format = (n: number) => n.toLocaleString(rtl ? "fa-IR" : "en", { minimumIntegerDigits: 2 });

  return (
    <div
      className={`project-art art-${id}`}
      role="group"
      aria-label={name}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move((event.key === "ArrowRight" ? 1 : -1) * (rtl ? -1 : 1));
      }}
    >
      <div className="art-grid" />
      <div className="gallery-stage">
        <div
          className="gallery-ring"
          aria-hidden="true"
          key={lang}
          style={{
            transform: `translateZ(-${radius}) rotateY(${turn * step * (rtl ? 1 : -1)}deg)`,
          }}
        >
          {gallery.map((slide, index) => (
            <div
              key={slide.file}
              className={`art-window${index === current ? " is-current" : ""}`}
              style={{ transform: `rotateY(${index * step * (rtl ? -1 : 1)}deg) translateZ(${radius})` }}
            >
              <div className="window-bar">
                <i />
                <i />
                <i />
                <span>{name}</span>
                <small dir="ltr">
                  {format(index + 1)} / {format(count)}
                </small>
              </div>
              <div className="window-content">
                <Image
                  src={`/projects/${id}/${slide.file}.webp`}
                  alt={slide[lang]}
                  fill
                  draggable={false}
                />
              </div>
            </div>
          ))}
        </div>
        <ClientButton
          className="gallery-expand"
          aria-haspopup="dialog"
          aria-label={(rtl ? "نمایش بزرگ‌تر تصویر " : "Enlarge screenshot of ") + name + " — " + caption}
          onClick={() => {
            setExpanded(true);
            viewer.current?.showModal();
          }}
        >
          <Maximize2 size={16} />
        </ClientButton>
      </div>
      <div className="project-gallery-controls">
        <ClientButton className="gallery-arrow" onClick={() => move(-1)} aria-label={previous}>
          {rtl ? <ChevronRight /> : <ChevronLeft />}
        </ClientButton>
        <span className="gallery-status" aria-live="polite" aria-atomic="true">
          {gallery[current][lang]} ({format(current + 1)} / {format(count)})
        </span>
        <ClientButton className="gallery-arrow" onClick={() => move(1)} aria-label={next}>
          {rtl ? <ChevronLeft /> : <ChevronRight />}
        </ClientButton>
      </div>
      {number !== undefined && (
        <span className="project-no" aria-hidden="true">
          {format(number)}
        </span>
      )}
      <dialog
        className="image-viewer"
        ref={viewer}
        aria-label={name}
        onClose={() => {
          setZoomed(false);
          setExpanded(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) viewer.current?.close();
        }}
      >
        <div className="viewer-toolbar">
          <button
            type="button"
            aria-label={rtl ? "بستن تصویر" : "Close image"}
            onClick={() => viewer.current?.close()}
          >
            <X />
          </button>
          <span aria-live="polite">
            {caption} · {format(current + 1)} / {format(count)}
          </span>
          <button
            type="button"
            aria-label={zoomed ? (rtl ? "کوچک‌نمایی" : "Zoom out") : rtl ? "بزرگ‌نمایی" : "Zoom in"}
            onClick={() => setZoomed((value) => !value)}
          >
            {zoomed ? <ZoomOut /> : <ZoomIn />}
          </button>
          <button type="button" onClick={() => move(-1)} aria-label={previous}>
            {rtl ? <ChevronRight /> : <ChevronLeft />}
          </button>
          <button type="button" onClick={() => move(1)} aria-label={next}>
            {rtl ? <ChevronLeft /> : <ChevronRight />}
          </button>
        </div>
        <div
          key={current}
          className="viewer-image"
          data-zoomed={zoomed}
          tabIndex={0}
          role="region"
          aria-label={caption}
          onKeyDown={(e) => {
            if (zoomed) e.stopPropagation();
          }}
        >
          {expanded && (
            <Image
              src={`/projects/${id}/${gallery[current].file}.webp`}
              width={1440}
              height={700}
              alt={caption}
            />
          )}
        </div>
      </dialog>
    </div>
  );
}
