import { galleries } from "./project-gallery";
import type { Lang } from "./copy";
const featured = [
  {
    id: "uniapp",
    stack: ["Next.js", "React", "PostgreSQL", "Prisma", "Zod", "OpenAPI", "Vitest", "Playwright"],
    url: "https://myuniapp.ir",
    repo: null,
    category: "product",
    name: "UniApp",
    en: {
      type: "PRODUCT · INDEPENDENT",
      desc: "A multi-semester academic platform bringing schedules, courses, assignments, exams, grades, GPA, and student workflows together.",
    },
    fa: {
      type: "محصول مستقل · پلتفرم وب",
      desc: "پلتفرم مدیریت تحصیلی چندترمی که برنامه هفتگی، درس‌ها، تکالیف، آزمون‌ها، نمرات، معدل و امور روزمره دانشجویی را یک‌جا گرد هم می‌آورد.",
    },
  },
  {
    id: "minewear",
    stack: [
      "Next.js",
      "React",
      "Prisma",
      "PostgreSQL",
      "ZarinPal",
      "TorobPay",
      "Playwright",
      "GitHub Actions",
    ],
    url: "https://minewear.ir",
    repo: null,
    category: "product",
    name: "MineWear",
    en: {
      type: "E-COMMERCE · PRODUCTION",
      desc: "An end-to-end fashion e-commerce platform covering the product catalog, variants, inventory, cart, wishlist, discounts, checkout, payments, and admin workflows.",
    },
    fa: {
      type: "فروشگاه آنلاین · نسخه عملیاتی",
      desc: "فروشگاه آنلاین پوشاک با پیاده‌سازی کامل؛ شامل کاتالوگ و تنوع محصولات، مدیریت موجودی، سبد خرید، علاقه‌مندی‌ها، تخفیف‌ها، فرایند ثبت سفارش و پرداخت و گردش‌کارهای پنل مدیریت.",
    },
  },
  {
    id: "lifehq",
    category: "product",
    stack: ["MagicPath", "RTL UI", "Data Visualization", "Browser Storage", "AI-Assisted Development"],
    repo: null,
    name: "Life HQ",
    en: {
      type: "PRODUCT · PERSONAL",
      desc: "A Persian dashboard I built to plan my study week, track job applications and investments, organize my game library, and remember important dates.",
    },
    fa: {
      type: "محصول شخصی · داشبورد فارسی",
      desc: "برنامهٔ مطالعه، پیگیری درخواست‌های شغلی و مدیریت سرمایه‌گذاری‌هایم را در یک داشبورد جمع کردم. برای بازی‌ها و یادآوری تولدها و مناسبت‌ها هم فضای جداگانه‌ای ساختم.",
    },
  },
  {
    id: "amazon",
    stack: ["JavaScript", "HTML5 / CSS3", "Fetch / XHR", "JSON", "Jasmine"],
    repo: "https://github.com/re-ygh/javascript-amazon-project",
    category: "product",
    name: "Amazon Shopping Project",
    en: {
      type: "E-COMMERCE · JAVASCRIPT",
      desc: "An Amazon-inspired shopping experience with dynamic product listings, search and filtering, cart and quantity updates, checkout, order history, delivery tracking, and Jasmine tests.",
    },
    fa: {
      type: "فروشگاه اینترنتی · JavaScript",
      desc: "تجربه خرید آنلاین الهام‌گرفته از آمازون، با فهرست پویای محصولات، جست‌وجو و فیلتر، مدیریت سبد خرید و تعداد کالاها، تسویه‌حساب، تاریخچه سفارش‌ها و رهگیری ارسال؛ همراه با تست‌های Jasmine.",
    },
  },
  {
    id: "movieapp",
    stack: ["React", "Vite", "Tailwind CSS", "Appwrite", "JavaScript", "ESLint"],
    repo: "https://github.com/re-ygh/Movie-App-withREACT",
    category: "frontend",
    name: "Movie App",
    en: {
      type: "FRONTEND · REACT APPLICATION",
      desc: "A movie discovery app for browsing trending titles and exploring films, with Appwrite-powered search analytics and a component-driven React interface.",
    },
    fa: {
      type: "فرانت‌اند · اپلیکیشن React",
      desc: "اپلیکیشنی برای کشف فیلم‌ها؛ با امکان مرور فیلم‌های پرطرفدار و جست‌وجوی آثار، ثبت آمار جست‌وجو در Appwrite و رابط کاربری کامپوننت‌محور با React.",
    },
  },
  {
    id: "mobyar",
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "SQLAlchemy", "Docker"],
    repo: "https://github.com/re-ygh/mobyar",
    category: "product",
    name: "Mobyar",
    faName: "موبیار",
    en: {
      type: "TEAM PROJECT · FULL-STACK",
      desc: "An integrated management system for a mobile store and repair center, covering sales, orders, inventory, and repair workflows.",
    },
    fa: {
      type: "پروژه تیمی · فول‌استک",
      desc: "سامانه یکپارچه مدیریت فروشگاه موبایل و مرکز تعمیرات، با پوشش فرایندهای فروش، سفارش‌ها، موجودی و تعمیرات.",
    },
  },
] as const;
const academic = [
  {
    id: "rl",
    stack: ["Python", "Reinforcement Learning", "Optimization", "Benchmarking"],
    repo: "https://github.com/re-ygh/rl-workflow-scheduling-challenge",
    name: "RL Workflow Scheduling",
    faName: "زمان‌بندی گردش‌کار با یادگیری تقویتی",
    en: {
      type: "RESEARCH · REINFORCEMENT LEARNING",
      desc: "Research challenge exploring reinforcement-learning-based workflow scheduling and multi-objective optimization across makespan, energy, cost and tardiness.",
    },
    fa: {
      type: "پژوهش · یادگیری تقویتی",
      desc: "چالش پژوهشی در زمینه زمان‌بندی گردش‌کارها با یادگیری تقویتی و بهینه‌سازی چندمعیاره بر اساس زمان کل اجرا (Makespan)، مصرف انرژی، هزینه و میزان دیرکرد.",
    },
  },
  {
    id: "lowlight",
    stack: ["Python", "PyTorch", "OpenCV", "NumPy", "Residual U-Net"],
    repo: "https://github.com/re-ygh/low-light-image-enhancement",
    name: "Low-Light Image Enhancement",
    faName: "بهبود تصویر در نور کم",
    en: {
      type: "COMPUTER VISION · DEEP LEARNING",
      desc: "Image enhancement pipeline combining classical methods with a Residual U-Net model, evaluated with PSNR, SSIM and MAE.",
    },
    fa: {
      type: "بینایی ماشین · یادگیری عمیق",
      desc: "خط لوله بهبود تصویر که روش‌های کلاسیک را با مدل Residual U-Net ترکیب می‌کند و با معیارهای PSNR، SSIM و MAE ارزیابی شده است.",
    },
  },
  {
    id: "alfs",
    stack: ["C++17", "CMake", "Unix Sockets", "JSON", "CTest"],
    repo: "https://github.com/re-ygh/Anushiravan_Level_Fair_Scheduler",
    name: "ALFS Scheduler",
    faName: "زمان‌بند ALFS",
    en: {
      type: "SYSTEMS PROGRAMMING",
      desc: "A modular CFS-style fair scheduler with event handling, task allocation and JSON communication over Unix Domain Sockets.",
    },
    fa: {
      type: "برنامه‌نویسی سیستمی",
      desc: "پیاده‌سازی زمان‌بند منصفانه و ماژولار به سبک CFS، با مدیریت رویدادها، تخصیص وظایف و تبادل داده‌های JSON از طریق Unix Domain Sockets.",
    },
  },
  {
    id: "campus",
    stack: ["Java 17", "Spring Boot", "React", "RabbitMQ", "Redis", "PostgreSQL", "Docker"],
    repo: "https://github.com/Shalasinc/Smart-Campus-Platform",
    name: "Smart Campus Platform",
    en: {
      type: "TEAM PROJECT · MICROSERVICES",
      desc: "A team-built smart-campus microservices platform. Contributed to the API Gateway and Authentication Service.",
    },
    fa: {
      type: "پروژه تیمی · مایکروسرویس",
      desc: "پلتفرمی تیمی برای دانشگاه هوشمند بر پایه معماری مایکروسرویس؛ مشارکت من در توسعه API Gateway و سرویس احراز هویت بوده است.",
    },
  },
  {
    id: "chess",
    stack: ["Java", "Java Swing", "OOP"],
    repo: "https://github.com/re-ygh/chess-crusader",
    name: "Chess Crusader",
    en: {
      type: "JAVA · DESKTOP GAME",
      desc: "Two-player strategy game with custom rules, multiple board sizes and in-game chat.",
    },
    fa: {
      type: "جاوا · بازی دسکتاپ",
      desc: "بازی استراتژیک دونفره با قوانین سفارشی، اندازه‌های متنوع صفحه و گفت‌وگوی درون‌بازی.",
    },
  },
  {
    id: "twitter",
    stack: ["Java", "Java Swing", "Java Sockets", "PBKDF2"],
    repo: "https://github.com/re-ygh/twitter",
    name: "Twitter-like Client / Server",
    faName: "کلاینت و سرور مشابه توییتر",
    en: {
      type: "NETWORK PROGRAMMING",
      desc: "Desktop social-network application with registration, login, posting, timeline, likes, saves and a Java socket server.",
    },
    fa: {
      type: "برنامه‌نویسی شبکه",
      desc: "اپلیکیشن شبکه اجتماعی دسکتاپ با قابلیت ثبت‌نام، ورود، انتشار پست، مشاهده تایم‌لاین، لایک و ذخیره پست‌ها؛ با سرور مبتنی بر Java Socket.",
    },
  },
  {
    id: "minesweeper",
    stack: ["C++", "Console UI", "2D Arrays", "Randomized Logic"],
    repo: "https://github.com/re-ygh/minesweeper",
    name: "Minesweeper",
    en: {
      type: "C++ · CONSOLE GAME",
      desc: "A terminal-based Minesweeper game with a 10×10 grid, randomized mines, adjacent-mine hints, and flag/reveal actions.",
    },
    fa: {
      type: "C++ · بازی کنسولی",
      desc: "بازی مین‌روب در محیط ترمینال با صفحه ۱۰×۱۰، مین‌های تصادفی، نمایش تعداد مین‌های مجاور و امکان علامت‌گذاری یا باز کردن خانه‌ها.",
    },
  },
  {
    id: "treasure-hunt",
    stack: ["Java", "OOP", "2D Grid", "File I/O"],
    repo: "https://github.com/re-ygh/TreasureHunt",
    name: "TreasureHunt",
    en: {
      type: "JAVA · TURN-BASED GRID GAME",
      desc: "A two-player 10×10 grid adventure with treasure, portals, traps, breakable walls, player abilities, and save/load support.",
    },
    fa: {
      type: "Java · بازی نوبتی شبکه‌ای",
      desc: "بازی ماجراجویی دونفره روی صفحه ۱۰×۱۰، با گنج، درگاه‌ها، تله‌ها، دیوارهای تخریب‌پذیر، قابلیت‌های ویژه بازیکنان و امکان ذخیره و بارگذاری بازی.",
    },
  },
  {
    id: "youtube-ui",
    stack: ["HTML5", "CSS3", "Flexbox", "CSS Grid"],
    repo: null,
    name: "YouTube UI Recreation",
    en: {
      type: "FRONTEND · HTML & CSS",
      desc: "A YouTube-inspired interface recreation built with HTML and CSS, including the header, sidebar, and video browsing layout.",
    },
    fa: {
      type: "فرانت‌اند · HTML و CSS",
      desc: "بازآفرینی رابط کاربری YouTube با HTML و CSS، شامل هدر، نوار کناری و چیدمان مرور ویدئوها.",
    },
  },
  {
    id: "connect-four",
    stack: ["Java", "Java Swing", "Minimax", "Game AI"],
    repo: "https://github.com/re-ygh/ConnectFour-Against-AI",
    name: "Connect Four Against AI",
    en: {
      type: "JAVA · GAME AI",
      desc: "A Java Swing Connect Four game with Human vs AI and AI vs AI modes, using a minimax-based decision strategy.",
    },
    fa: {
      type: "Java · هوش مصنوعی بازی",
      desc: "بازی Connect Four با رابط گرافیکی Java Swing و دو حالت انسان در برابر هوش مصنوعی و هوش مصنوعی در برابر هوش مصنوعی؛ با تصمیم‌گیری مبتنی بر الگوریتم Minimax.",
    },
  },
  {
    id: "intelligent-transport",
    stack: ["Java", "Java Swing", "Graph Algorithms", "MST", "TSP"],
    repo: "https://github.com/re-ygh/IntelegentTransprtationSystem",
    name: "Intelligent Transportation System",
    en: {
      type: "JAVA · GRAPH VISUALIZATION",
      desc: "A university transport-network desktop app with interactive graph visualization, reachability checks, minimum spanning tree, TSP routing, and reservations.",
    },
    fa: {
      type: "Java · نمایش گراف و مسیریابی",
      desc: "اپلیکیشن دسکتاپ برای مدل‌سازی شبکه حمل‌ونقل دانشگاه با نمایش تعاملی گراف، بررسی مسیرپذیری، محاسبه درخت پوشای کمینه (MST)، حل مسئله فروشنده دوره‌گرد (TSP) و مدیریت رزروها.",
    },
  },
  {
    id: "bank-account",
    stack: ["Java", "OOP", "Gson", "File I/O"],
    repo: "https://github.com/re-ygh/BankAccountManagement",
    name: "Bank Account Management",
    en: {
      type: "JAVA · CONSOLE APPLICATION",
      desc: "A console-based account manager for creating accounts, signing in, managing account details and balances, and recording login/logout activity.",
    },
    fa: {
      type: "Java · برنامه کنسولی",
      desc: "برنامه کنسولی مدیریت حساب بانکی برای ایجاد حساب، ورود، مدیریت اطلاعات و موجودی حساب و ثبت سوابق ورود و خروج.",
    },
  },
  {
    id: "event-management",
    stack: ["Java", "Data Structures", "Heap", "Hash Table"],
    repo: "https://github.com/re-ygh/event-management",
    name: "Event Management",
    en: {
      type: "JAVA · DATA STRUCTURES",
      desc: "A console-based event and participant manager using an array-backed heap for event ordering and hash-table exercises for participant records.",
    },
    fa: {
      type: "Java · ساختمان داده",
      desc: "برنامه کنسولی مدیریت رویدادها و شرکت‌کنندگان؛ با استفاده از Heap مبتنی بر آرایه برای مرتب‌سازی رویدادها و Hash Table برای نگهداری اطلاعات شرکت‌کنندگان.",
    },
  },
] as const;

function localize<T extends (typeof featured | typeof academic)[number]>(project: T, lang: Lang) {
  const name = lang === "fa" && "faName" in project ? project.faName : project.name;
  return { ...project, name, ...project[lang] };
}
export function getProjects(lang: Lang) {
  return {
    items: featured.map((p) => ({ ...localize(p, lang), gallery: galleries[p.id] })),
    academicItems: academic.map((p) => localize(p, lang)),
  };
}
