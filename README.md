# Reza Yaghoubi — Personal Portfolio

Bilingual (English/Persian) engineering portfolio built with Next.js, TypeScript, CSS, Canvas and the Web Animations API.

## Features
- English and Persian content with independent LTR / RTL direction. The language and theme are remembered in local storage.
- Sections and cards animate once as they enter the viewport. Reduced motion skips the entrances.
- Responsive layout and accessible reduced-motion fallback.
- Hero planet and floating glass callouts respond to the same proximity-based magnetic interaction as the buttons.
- Animated horizontal orbital rings and a rotating 3D-projected city-light field, with contrast tuned for dark and warm light themes.
- Floating hero callouts can be dragged anywhere in the viewport, including while scrolling, then ease back to their live home position over 1.45–2.9 seconds depending on distance (instant for reduced motion).
- Sticky navigation with the theme pull-cord anchored to the same header across desktop, tablet, and mobile.
- Slowly rotating hero sphere with a moving specular highlight and subtle surface refraction.
- Refined, restrained glass surfaces, ambient lighting, floating 3D hero artwork, and reveal-on-scroll sections.
- Project filters and interactive case-study dialogs.
- Subtle proximity-based magnetic movement for buttons, interactive links, entire skill-group cards, and their technology badges; project and statistic cards remain stationary.
- Dark-first theme system with a draggable elastic pull-cord and expanding ripple transition between themes.
- Warm, low-glare light theme with softened neutral surfaces.
- No database or server-side content store. Portfolio content is versioned with the source.

## Design system
- Space Grotesk is served locally through `next/font` and Fontsource.
- Persian typeface: Vazirmatn Variable for headings, navigation, and body copy.
- Persian body typeface: Vazirmatn Variable, bundled locally through `next-persian-fonts`.
- Theme switching: accessible draggable pull-cord; first visit defaults to dark mode, the selected theme is remembered in local storage, and supported browsers use a slower, expanded circular View Transition reveal from the pull-cord.

## Education
- The Education section links to LinkedIn for certificates and courses.

## Case studies
- The featured and academic cards open a bilingual case study. Story text is loaded on demand from `app/case-study.tsx`.
- A project with `repo: null` uses a lock button in the card and the dialog. A separate `url` points to the public product when available.
- The About portrait pauses off screen and in hidden tabs, and respects changes to reduced motion.

## Project image galleries
- Each featured project has a set of WebP screenshots in `public/projects/<id>/`. The file names, slide order and English/Persian descriptions live in `app/project-gallery.tsx`.
- UniApp, MineWear and Life HQ use owner-supplied screenshots. Movie App was captured on Vercel with the unavailable trending feed omitted. Amazon Shopping and Mobyar were captured locally using their bundled catalog and demo data.
- The arrow buttons and keyboard arrow keys rotate the browser windows. Reduced motion switches screenshots instantly.
- Select a screenshot to enlarge it. Escape returns to the gallery or case study.
- Shared project details and localized descriptions live in `app/projects.ts`. General content is in `app/copy.ts`.

## Featured work
- [UniApp](https://myuniapp.ir) — private repository
- [MineWear](https://minewear.ir) — private repository
- Life HQ — personal dashboard built in MagicPath, private source
- [Amazon Shopping Project](https://github.com/re-ygh/javascript-amazon-project)
- [Movie App](https://github.com/re-ygh/Movie-App-withREACT)
- [Mobyar](https://github.com/re-ygh/mobyar)

## Academic projects
- [RL Workflow Scheduling](https://github.com/re-ygh/rl-workflow-scheduling-challenge)
- [Low-Light Image Enhancement](https://github.com/re-ygh/low-light-image-enhancement)
- [ALFS Scheduler](https://github.com/re-ygh/Anushiravan_Level_Fair_Scheduler)
- [Smart Campus Platform](https://github.com/Shalasinc/Smart-Campus-Platform)
- [Chess Crusader](https://github.com/re-ygh/chess-crusader)
- [Twitter-like Client / Server](https://github.com/re-ygh/twitter)
- [Minesweeper](https://github.com/re-ygh/minesweeper)
- [TreasureHunt](https://github.com/re-ygh/TreasureHunt)
- YouTube UI Recreation — private repository
- [Connect Four Against AI](https://github.com/re-ygh/ConnectFour-Against-AI)
- [Intelligent Transportation System](https://github.com/re-ygh/IntelegentTransprtationSystem)
- [Bank Account Management](https://github.com/re-ygh/BankAccountManagement)
- [Event Management](https://github.com/re-ygh/event-management)
## Local development
```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Verification
```bash
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright starts the production build on 127.0.0.1:3226. To use an installed Chrome instead of bundled Chromium, set `PW_CHANNEL=chrome`.

## Content accuracy notes
Project descriptions are based on the owner's supplied master CV and repository README files. The public LinkedIn profile metadata and listed skills/experience were reviewed. Individual LinkedIn activity posts and full certificate records were not available through the public profile extraction, so they are not fabricated or represented as a complete feed. Screenshots and original certificate image files should be added when supplied or when publicly accessible source URLs are confirmed.

## Contact
- Email: yaghoubi13.reza83@gmail.com
- Telegram: https://t.me/Re_ygh
- LinkedIn: https://www.linkedin.com/in/reza-yaghoubi-81a761353
- GitHub: https://github.com/re-ygh

## Portfolio content notes
- Featured projects include UniApp, MineWear, Life HQ, Amazon Shopping, Movie App, and Mobyar. SafariiStore appears under freelance experience.
- Experience includes Teaching Assistant work in Artificial Intelligence and Operating Systems at the University of Guilan.
- Academic work includes Minesweeper, TreasureHunt, YouTube UI Recreation, Connect Four Against AI, Intelligent Transportation System, Bank Account Management, Event Management, and the team Smart Campus Platform. The Smart Campus entry links to the shared Shalasinc repository and describes Reza's API Gateway and Authentication Service contribution.
