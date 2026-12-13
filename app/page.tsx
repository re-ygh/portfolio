"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type MouseEvent as ReactMouseEvent } from "react";
import { flushSync } from "react-dom";
import { useOrbitalHero } from "./orbital-hero";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Linkedin, Mail, Menu, Moon, Sun, X, Send, Globe2, Code2, Sparkles, ExternalLink, GraduationCap, BriefcaseBusiness, Layers3 } from "lucide-react";

type Lang = "en" | "fa";
const copy = {
 en: {
  nav:["About","Experience","Projects","Skills","Education","Contact"], available:"AVAILABLE FOR REMOTE OPPORTUNITIES", titleA:"Ideas into",titleB:"digital",titleC:"experiences.", intro:"Hey, I’m Reza — a software engineer and full-stack developer who enjoys turning ambitious ideas into useful, reliable digital products.", work:"Explore my work",contact:"Let's connect",focus:"Full-stack",focusSub:"Product engineering",build:"0 → 1",buildSub:"From idea to launch",remote:"Remote",remoteSub:"Global collaboration",statValues:["Full-stack","0 → 1","2023–27","AI + OS"],chipOne:"Creative Engineering",chipOneSub:"Ideas → Experiences",chipTwo:"Build · Ship · Iterate",chipTwoSub:"Always improving",chipThree:"Full-stack",chipThreeSub:"Web · Product",ticker:["PRODUCT ENGINEERING","FULL-STACK DEVELOPMENT","SYSTEM DESIGN","CREATIVE TECHNOLOGY","API & INTEGRATIONS","CLOUD & DEVOPS","INTERACTIVE EXPERIENCES","AI-ASSISTED BUILDING"],aboutLabel:"01 / ABOUT ME",aboutTitle:"I’m Reza Yaghoubi.",aboutAccent:"Software engineer & full-stack developer.",aboutSub:"I enjoy building useful products and exploring how thoughtful engineering makes them better.",aboutText:"I’m a Computer Engineering student at the University of Guilan, interested in product engineering, system design, and mobile development. I build web products from the ground up, working across user interfaces, APIs, databases, and deployment. I’m especially interested in making software reliable and easy to use. I enjoy exploring new technologies and learning through hands-on projects, and I’m also developing my skills in mobile app development. Alongside building software, I work as a teaching assistant in Artificial Intelligence and Operating Systems.",stat1:"Product development",stat2:"From idea to deployment",stat3:"Computer Engineering · Guilan",stat4:"Teaching Assistant",experience:"02 / PROFESSIONAL EXPERIENCE",experienceTitle:"Building things",experienceAccent:"that matter.",experienceSub:"Hands-on engineering across real products, freelance projects, and academia.",jobs:[
  ["2026 — Present","Teaching Assistant","University of Guilan","Supporting students with course topics and exercises in Artificial Intelligence."],
  ["Academic role","Teaching Assistant","University of Guilan","Supporting students as they learn operating systems concepts and work through course exercises."],
  ["2026 — Present","Full-stack Developer","MineWear","End-to-end e-commerce engineering: storefront, backend, database, payments, inventory, testing, and production operations."],
  ["Independent Product","Founder & Full-stack Developer","UniApp","Building a multi-semester academic management platform, from product architecture to APIs, access control, testing and deployment."],
  ["Freelance","Developer","SafariiStore","Diagnosed and fixed a checkout payment redirect/callback issue affecting customers referred from Torob."]
 ],projects:"03 / SELECTED WORK",projectsTitle:"Selected",projectsAccent:"projects.",projectsSub:"A closer look at products, engineering challenges, and practical work.",all:"All",product:"Products & e-commerce",frontend:"Frontend",academicEyebrow:"03.1 / ACADEMIC PROJECTS",academicTitle:"Academic projects",academicSub:"A collection of university, research, and systems projects from my engineering journey.",caseStudy:"View project",live:"View live site",github:"Source code",items:[
  {id:"uniapp",name:"UniApp",type:"PRODUCT · INDEPENDENT",desc:"A multi-semester academic platform bringing schedules, courses, assignments, exams, grades, GPA, and student workflows together.",stack:["Next.js","React","PostgreSQL","Prisma","Zod","OpenAPI","Vitest","Playwright"],url:"https://myuniapp.ir",repo:"https://github.com/re-ygh/UniApp",category:"product",visual:"uni"},
  {id:"minewear",name:"MineWear",type:"E-COMMERCE · PRODUCTION",desc:"An end-to-end fashion e-commerce platform covering the product catalog, variants, inventory, cart, wishlist, discounts, checkout, payments, and admin workflows.",stack:["Next.js","React","Prisma","PostgreSQL","ZarinPal","TorobPay","Playwright","GitHub Actions"],url:"https://minewear.ir",repo:"https://github.com/re-ygh/mine-wear-src",category:"product",gallery:{src:"/projects/minewear-gallery.webp",count:6}},
  {id:"amazon",name:"Amazon Shopping Project",type:"E-COMMERCE · JAVASCRIPT",desc:"An Amazon-inspired shopping experience with dynamic product listings, search and filtering, cart and quantity updates, checkout, order history, delivery tracking, and Jasmine tests.",stack:["JavaScript","HTML5 / CSS3","Fetch / XHR","JSON","Jasmine"],repo:"https://github.com/re-ygh/javascript-amazon-project",category:"product",visual:"amazon"},
  {id:"movieapp",name:"Movie App",type:"FRONTEND · REACT APPLICATION",desc:"A movie discovery app for browsing trending titles and exploring films, with Appwrite-powered search analytics and a component-driven React interface.",stack:["React","Vite","Tailwind CSS","Appwrite","JavaScript","ESLint"],repo:"https://github.com/re-ygh/Movie-App-withREACT",category:"frontend",visual:"movieapp"},
  {id:"mobyar",name:"Mobyar",type:"TEAM PROJECT · FULL-STACK",desc:"An integrated management system for a mobile store and repair center, covering sales, orders, inventory, and repair workflows.",stack:["Python","FastAPI","React","PostgreSQL","SQLAlchemy","Docker"],repo:"https://github.com/re-ygh/mobyar",category:"product"}
],
  academicItems:[
  {id:"rl",name:"RL Workflow Scheduling",type:"RESEARCH · REINFORCEMENT LEARNING",desc:"Research challenge exploring reinforcement-learning-based workflow scheduling and multi-objective optimization across makespan, energy, cost and tardiness.",stack:["Python","Reinforcement Learning","Optimization","Benchmarking"],repo:"https://github.com/re-ygh/rl-workflow-scheduling-challenge"},
  {id:"lowlight",name:"Low-Light Image Enhancement",type:"COMPUTER VISION · DEEP LEARNING",desc:"Image enhancement pipeline combining classical methods with a Residual U-Net model, evaluated with PSNR, SSIM and MAE.",stack:["Python","PyTorch","OpenCV","NumPy","Residual U-Net"],repo:"https://github.com/re-ygh/low-light-image-enhancement"},
  {id:"alfs",name:"ALFS Scheduler",type:"SYSTEMS PROGRAMMING",desc:"A modular CFS-style fair scheduler with event handling, task allocation and JSON communication over Unix Domain Sockets.",stack:["C++17","CMake","Unix Sockets","JSON","CTest"],repo:"https://github.com/re-ygh/Anushiravan_Level_Fair_Scheduler"},
  {id:"campus",name:"Smart Campus Platform",type:"TEAM PROJECT · MICROSERVICES",desc:"A team-built smart-campus microservices platform. Contributed to the API Gateway and Authentication Service.",stack:["Java 17","Spring Boot","React","RabbitMQ","Redis","PostgreSQL","Docker"],repo:"https://github.com/Shalasinc/Smart-Campus-Platform"},
  {id:"chess",name:"Chess Crusader",type:"JAVA · DESKTOP GAME",desc:"Two-player strategy game with custom rules, multiple board sizes and in-game chat.",stack:["Java","Java Swing","OOP"],repo:"https://github.com/re-ygh/chess-crusader"},
  {id:"twitter",name:"Twitter-like Client / Server",type:"NETWORK PROGRAMMING",desc:"Desktop social-network application with registration, login, posting, timeline, likes, saves and a Java socket server.",stack:["Java","Java Swing","Java Sockets","PBKDF2"],repo:"https://github.com/re-ygh/twitter"},
  {id:"minesweeper",name:"Minesweeper",type:"C++ · CONSOLE GAME",desc:"A terminal-based Minesweeper game with a 10×10 grid, randomized mines, adjacent-mine hints, and flag/reveal actions.",stack:["C++","Console UI","2D Arrays","Randomized Logic"],repo:"https://github.com/re-ygh/minesweeper"},
  {id:"treasure-hunt",name:"TreasureHunt",type:"JAVA · TURN-BASED GRID GAME",desc:"A two-player 10×10 grid adventure with treasure, portals, traps, breakable walls, player abilities, and save/load support.",stack:["Java","OOP","2D Grid","File I/O"],repo:"https://github.com/re-ygh/TreasureHunt"},
  {id:"youtube-ui",name:"YouTube UI Recreation",type:"FRONTEND · HTML & CSS",desc:"A YouTube-inspired interface recreation built with HTML and CSS, including the header, sidebar, and video browsing layout.",stack:["HTML5","CSS3","Flexbox","CSS Grid"],repo:"https://github.com/re-ygh/youtube"},
  {id:"connect-four",name:"Connect Four Against AI",type:"JAVA · GAME AI",desc:"A Java Swing Connect Four game with Human vs AI and AI vs AI modes, using a minimax-based decision strategy.",stack:["Java","Java Swing","Minimax","Game AI"],repo:"https://github.com/re-ygh/ConnectFour-Against-AI"},
  {id:"intelligent-transport",name:"Intelligent Transportation System",type:"JAVA · GRAPH VISUALIZATION",desc:"A university transport-network desktop app with interactive graph visualization, reachability checks, minimum spanning tree, TSP routing, and reservations.",stack:["Java","Java Swing","Graph Algorithms","MST","TSP"],repo:"https://github.com/re-ygh/IntelegentTransprtationSystem"},
  {id:"bank-account",name:"Bank Account Management",type:"JAVA · CONSOLE APPLICATION",desc:"A console-based account manager for creating accounts, signing in, managing account details and balances, and recording login/logout activity.",stack:["Java","OOP","Gson","File I/O"],repo:"https://github.com/re-ygh/BankAccountManagement"},
  {id:"event-management",name:"Event Management",type:"JAVA · DATA STRUCTURES",desc:"A console-based event and participant manager using an array-backed heap for event ordering and hash-table exercises for participant records.",stack:["Java","Data Structures","Heap","Hash Table"],repo:"https://github.com/re-ygh/event-management"}
],skills:"04 / TOOLKIT",skillsTitle:"My engineering",skillsAccent:"toolkit.",skillsSub:"A practical toolkit built through shipping projects and solving real problems.",groups:[
  ["Frontend","JavaScript (ES6+)","React","Next.js","HTML5 / CSS3","Tailwind CSS","Responsive & RTL UI"],
  ["Backend & APIs","Node.js","Next.js Server/API","Python","FastAPI","REST APIs","Prisma ORM","Zod / OpenAPI / JWT"],
  ["Data & Architecture","PostgreSQL","SQL","Database Design","Redis","RabbitMQ","System Design","Database Migrations"],
  ["Quality & Delivery","Vitest","Playwright","pytest","CTest","Git / GitHub","GitHub Actions","Docker / Linux / Vercel"],
  ["AI & Computer Vision","PyTorch","OpenCV","Image Processing","Residual U-Net","Machine Learning"],
  ["Systems & Languages","Java","Spring Boot","C++17","CMake","Java Sockets","Unix Domain Sockets"]
 ],education:"05 / EDUCATION",educationTitle:"Learning is",educationAccent:"a constant.",degree:"B.Sc. in Computer Engineering",university:"University of Guilan",period:"2023 — 2027",languageTitle:"Languages",persian:"Persian — Native",english:"English — Fluent",certs:"Certificates & Courses",certText:"Selected certificates and technical courses completed through Maktabkhooneh, LinkedIn Learning, and the University of Guilan.",certificatesTitle:"Certificates & Courses",certificatesIntro:"A visual record of completed courses, technical learning, and academic participation.",certificates:[
  {id:"network-plus",name:"Network+ Fundamentals",issuer:"Maktabkhooneh",detail:"20-hour course · Completed 1405/01/02",image:0},
  {id:"intro-network",name:"Introductory Networking",issuer:"Maktabkhooneh",detail:"4-hour course · Completed 1405/01/03",image:1},
  {id:"devops",name:"DevOps and Modern Infrastructure",issuer:"University of Guilan · Computer Engineering Department",detail:"Seminar participation · April 26, 2025 · Certificate ID: 13008",image:2},
  {id:"ai-foundations",name:"Artificial Intelligence Foundations: Machine Learning",issuer:"LinkedIn Learning",detail:"Completed June 4, 2025 · 1 hour 50 minutes",image:3},
  {id:"react-js",name:"React JS Framework",issuer:"Maktabkhooneh",detail:"7-hour course · Completed 1404/05/29",image:4}
],contactLabel:"06 / GET IN TOUCH",contactTitle:"Have an idea?",contactAccent:"Let's make it real.",contactText:"I’m open to remote opportunities, meaningful collaborations, and conversations about building great products.",email:"Email me",footer:"Driven by curiosity. Built with intention.",resume:"Download CV",language:"فارسی"
 },
 fa: {
  nav:["درباره من","سوابق","پروژه‌ها","مهارت‌ها","تحصیلات","ارتباط"],available:"آماده همکاری ریموت",titleA:"ایده‌ها را به",titleB:"تجربه‌های",titleC:"دیجیتال تبدیل می‌کنم.",intro:"سلام، من رضا هستم؛ مهندس نرم‌افزار و توسعه‌دهنده فول‌استک. از تبدیل ایده‌های بلندپروازانه به محصولات دیجیتال کاربردی و قابل‌اعتماد لذت می‌برم.",work:"مشاهده پروژه‌ها",contact:"ارتباط با من",focus:"توسعه فول‌استک",focusSub:"مهندسی محصول",build:"از صفر تا یک",buildSub:"از ایده تا انتشار",remote:"ریموت",remoteSub:"همکاری بین‌المللی",statValues:["فول‌استک","۰ تا ۱","۱۴۰۲–۱۴۰۶","AI + OS"],chipOne:"مهندسی خلاق",chipOneSub:"از ایده تا تجربه",chipTwo:"بساز · عرضه کن · بهبود بده",chipTwoSub:"همیشه در حال بهبود",chipThree:"فول‌استک",chipThreeSub:"وب · محصول",ticker:["مهندسی محصول","توسعه فول‌استک","طراحی سیستم","فناوری خلاق","یکپارچه‌سازی و API","زیرساخت و دواپس","تجربه‌های تعاملی","توسعه با هوش مصنوعی"],aboutLabel:"۰۱ / درباره من",aboutTitle:"من رضا یعقوبی‌ام؛",aboutAccent:"مهندس نرم‌افزار و توسعه‌دهنده فول‌استک.",aboutSub:"از ساخت محصولات کاربردی و پیدا کردن راه‌های بهتر برای مهندسی آن‌ها لذت می‌برم.",aboutText:"دانشجوی مهندسی کامپیوتر دانشگاه گیلانم و به مهندسی محصول، طراحی سیستم و توسعه موبایل علاقه دارم. محصولات وب را از ابتدا تا استقرار می‌سازم و روی رابط کاربری، API، پایگاه داده و زیرساخت کار می‌کنم. به ساخت نرم‌افزارهای قابل‌اعتماد و خوش‌استفاده علاقه دارم. یادگیری فناوری‌های تازه و تجربه‌کردن آن‌ها در پروژه‌های عملی برایم جذاب است. در کنار توسعه نرم‌افزار، دستیار آموزشی درس‌های هوش مصنوعی و سیستم‌عامل هم هستم.",stat1:"توسعه محصول",stat2:"از ایده تا استقرار",stat3:"مهندسی کامپیوتر · گیلان",stat4:"دستیار آموزشی",experience:"۰۲ / سوابق حرفه‌ای",experienceTitle:"ساختن چیزهایی",experienceAccent:"که اثر می‌گذارند.",experienceSub:"تجربه عملی مهندسی در توسعه محصولات واقعی، پروژه‌های فریلنسری و فعالیت‌های دانشگاهی.",jobs:[
  ["۱۴۰۵ تاکنون","دستیار آموزشی","دانشگاه گیلان","همراهی دانشجویان در یادگیری مباحث و حل تمرین‌های درس هوش مصنوعی."],
  ["فعالیت دانشگاهی","دستیار آموزشی","دانشگاه گیلان","همراهی دانشجویان در یادگیری مباحث سیستم‌عامل و حل تمرین‌های درس."],
  ["۱۴۰۵ تاکنون","توسعه‌دهنده فول‌استک","MineWear","توسعه و مهندسی کامل فروشگاه آنلاین؛ از رابط کاربری و بک‌اند تا پایگاه داده، پرداخت، مدیریت موجودی، آزمون و عملیات در محیط واقعی."],
  ["محصول مستقل","بنیان‌گذار و توسعه‌دهنده فول‌استک","UniApp","توسعه پلتفرم مدیریت تحصیلی چندترمی؛ از معماری محصول تا API، کنترل دسترسی، تست و استقرار."],
  ["فریلنسری","توسعه‌دهنده","SafariiStore","مشکل Redirect و Callback درگاه پرداخت را که برای مشتریان ارجاع‌شده از ترب رخ می‌داد، شناسایی و برطرف کردم."]
 ],projects:"۰۳ / پروژه‌های منتخب",projectsTitle:"پروژه‌های",projectsAccent:"منتخب.",projectsSub:"نگاهی نزدیک‌تر به محصولات، چالش‌های مهندسی و تجربه‌های عملی.",all:"همه",product:"محصولات و فروشگاه‌های آنلاین",frontend:"فرانت‌اند",academicEyebrow:"۰۳.۱ / پروژه‌های دانشگاهی",academicTitle:"پروژه‌های دانشگاهی",academicSub:"مجموعه‌ای از پروژه‌های دانشگاهی، پژوهشی و مهندسی سیستم که در مسیر تحصیلی‌ام انجام داده‌ام.",caseStudy:"مشاهده پروژه",live:"مشاهده نسخه آنلاین",github:"کد منبع",items:[
  {id:"uniapp",name:"UniApp",type:"محصول مستقل · پلتفرم وب",desc:"پلتفرم مدیریت تحصیلی چندترمی که برنامه هفتگی، درس‌ها، تکالیف، آزمون‌ها، نمرات، معدل و امور روزمره دانشجویی را یک‌جا گرد هم می‌آورد.",stack:["Next.js","React","PostgreSQL","Prisma","Zod","OpenAPI","Vitest","Playwright"],url:"https://myuniapp.ir",repo:"https://github.com/re-ygh/UniApp",category:"product",visual:"uni"},
  {id:"minewear",name:"MineWear",type:"فروشگاه آنلاین · نسخه عملیاتی",desc:"فروشگاه آنلاین پوشاک با پیاده‌سازی کامل؛ شامل کاتالوگ و تنوع محصولات، مدیریت موجودی، سبد خرید، علاقه‌مندی‌ها، تخفیف‌ها، فرایند ثبت سفارش و پرداخت و گردش‌کارهای پنل مدیریت.",stack:["Next.js","React","Prisma","PostgreSQL","ZarinPal","TorobPay","Playwright","GitHub Actions"],url:"https://minewear.ir",repo:"https://github.com/re-ygh/mine-wear-src",category:"product",gallery:{src:"/projects/minewear-gallery.webp",count:6}},
  {id:"amazon",name:"Amazon Shopping Project",type:"فروشگاه اینترنتی · JavaScript",desc:"تجربه خرید آنلاین الهام‌گرفته از آمازون، با فهرست پویای محصولات، جست‌وجو و فیلتر، مدیریت سبد خرید و تعداد کالاها، تسویه‌حساب، تاریخچه سفارش‌ها و رهگیری ارسال؛ همراه با تست‌های Jasmine.",stack:["JavaScript","HTML5 / CSS3","Fetch / XHR","JSON","Jasmine"],repo:"https://github.com/re-ygh/javascript-amazon-project",category:"product",visual:"amazon"},
  {id:"movieapp",name:"Movie App",type:"فرانت‌اند · اپلیکیشن React",desc:"اپلیکیشنی برای کشف فیلم‌ها؛ با امکان مرور فیلم‌های پرطرفدار و جست‌وجوی آثار، ثبت آمار جست‌وجو در Appwrite و رابط کاربری کامپوننت‌محور با React.",stack:["React","Vite","Tailwind CSS","Appwrite","JavaScript","ESLint"],repo:"https://github.com/re-ygh/Movie-App-withREACT",category:"frontend",visual:"movieapp"},
  {id:"mobyar",name:"موبیار",type:"پروژه تیمی · فول‌استک",desc:"سامانه یکپارچه مدیریت فروشگاه موبایل و مرکز تعمیرات، با پوشش فرایندهای فروش، سفارش‌ها، موجودی و تعمیرات.",stack:["Python","FastAPI","React","PostgreSQL","SQLAlchemy","Docker"],repo:"https://github.com/re-ygh/mobyar",category:"product"}
],
  academicItems:[
  {id:"rl",name:"زمان‌بندی گردش‌کار با یادگیری تقویتی",type:"پژوهش · یادگیری تقویتی",desc:"چالش پژوهشی در زمینه زمان‌بندی گردش‌کارها با یادگیری تقویتی و بهینه‌سازی چندمعیاره بر اساس زمان کل اجرا (Makespan)، مصرف انرژی، هزینه و میزان دیرکرد.",stack:["Python","Reinforcement Learning","Optimization","Benchmarking"],repo:"https://github.com/re-ygh/rl-workflow-scheduling-challenge"},
  {id:"lowlight",name:"بهبود تصویر در نور کم",type:"بینایی ماشین · یادگیری عمیق",desc:"خط لوله بهبود تصویر که روش‌های کلاسیک را با مدل Residual U-Net ترکیب می‌کند و با معیارهای PSNR، SSIM و MAE ارزیابی شده است.",stack:["Python","PyTorch","OpenCV","NumPy","Residual U-Net"],repo:"https://github.com/re-ygh/low-light-image-enhancement"},
  {id:"alfs",name:"زمان‌بند ALFS",type:"برنامه‌نویسی سیستمی",desc:"پیاده‌سازی زمان‌بند منصفانه و ماژولار به سبک CFS، با مدیریت رویدادها، تخصیص وظایف و تبادل داده‌های JSON از طریق Unix Domain Sockets.",stack:["C++17","CMake","Unix Sockets","JSON","CTest"],repo:"https://github.com/re-ygh/Anushiravan_Level_Fair_Scheduler"},
  {id:"campus",name:"Smart Campus Platform",type:"پروژه تیمی · مایکروسرویس",desc:"پلتفرمی تیمی برای دانشگاه هوشمند بر پایه معماری مایکروسرویس؛ مشارکت من در توسعه API Gateway و سرویس احراز هویت بوده است.",stack:["Java 17","Spring Boot","React","RabbitMQ","Redis","PostgreSQL","Docker"],repo:"https://github.com/Shalasinc/Smart-Campus-Platform"},
  {id:"chess",name:"Chess Crusader",type:"جاوا · بازی دسکتاپ",desc:"بازی استراتژیک دونفره با قوانین سفارشی، اندازه‌های متنوع صفحه و گفت‌وگوی درون‌بازی.",stack:["Java","Java Swing","OOP"],repo:"https://github.com/re-ygh/chess-crusader"},
  {id:"twitter",name:"کلاینت و سرور مشابه توییتر",type:"برنامه‌نویسی شبکه",desc:"اپلیکیشن شبکه اجتماعی دسکتاپ با قابلیت ثبت‌نام، ورود، انتشار پست، مشاهده تایم‌لاین، لایک و ذخیره پست‌ها؛ با سرور مبتنی بر Java Socket.",stack:["Java","Java Swing","Java Sockets","PBKDF2"],repo:"https://github.com/re-ygh/twitter"},
  {id:"minesweeper",name:"Minesweeper",type:"C++ · بازی کنسولی",desc:"بازی مین‌روب در محیط ترمینال با صفحه ۱۰×۱۰، مین‌های تصادفی، نمایش تعداد مین‌های مجاور و امکان علامت‌گذاری یا باز کردن خانه‌ها.",stack:["C++","Console UI","2D Arrays","Randomized Logic"],repo:"https://github.com/re-ygh/minesweeper"},
  {id:"treasure-hunt",name:"TreasureHunt",type:"Java · بازی نوبتی شبکه‌ای",desc:"بازی ماجراجویی دونفره روی صفحه ۱۰×۱۰، با گنج، درگاه‌ها، تله‌ها، دیوارهای تخریب‌پذیر، قابلیت‌های ویژه بازیکنان و امکان ذخیره و بارگذاری بازی.",stack:["Java","OOP","2D Grid","File I/O"],repo:"https://github.com/re-ygh/TreasureHunt"},
  {id:"youtube-ui",name:"YouTube UI Recreation",type:"فرانت‌اند · HTML و CSS",desc:"بازآفرینی رابط کاربری YouTube با HTML و CSS، شامل هدر، نوار کناری و چیدمان مرور ویدئوها.",stack:["HTML5","CSS3","Flexbox","CSS Grid"],repo:"https://github.com/re-ygh/youtube"},
  {id:"connect-four",name:"Connect Four Against AI",type:"Java · هوش مصنوعی بازی",desc:"بازی Connect Four با رابط گرافیکی Java Swing و دو حالت انسان در برابر هوش مصنوعی و هوش مصنوعی در برابر هوش مصنوعی؛ با تصمیم‌گیری مبتنی بر الگوریتم Minimax.",stack:["Java","Java Swing","Minimax","Game AI"],repo:"https://github.com/re-ygh/ConnectFour-Against-AI"},
  {id:"intelligent-transport",name:"Intelligent Transportation System",type:"Java · نمایش گراف و مسیریابی",desc:"اپلیکیشن دسکتاپ برای مدل‌سازی شبکه حمل‌ونقل دانشگاه با نمایش تعاملی گراف، بررسی مسیرپذیری، محاسبه درخت پوشای کمینه (MST)، حل مسئله فروشنده دوره‌گرد (TSP) و مدیریت رزروها.",stack:["Java","Java Swing","Graph Algorithms","MST","TSP"],repo:"https://github.com/re-ygh/IntelegentTransprtationSystem"},
  {id:"bank-account",name:"Bank Account Management",type:"Java · برنامه کنسولی",desc:"برنامه کنسولی مدیریت حساب بانکی برای ایجاد حساب، ورود، مدیریت اطلاعات و موجودی حساب و ثبت سوابق ورود و خروج.",stack:["Java","OOP","Gson","File I/O"],repo:"https://github.com/re-ygh/BankAccountManagement"},
  {id:"event-management",name:"Event Management",type:"Java · ساختمان داده",desc:"برنامه کنسولی مدیریت رویدادها و شرکت‌کنندگان؛ با استفاده از Heap مبتنی بر آرایه برای مرتب‌سازی رویدادها و Hash Table برای نگهداری اطلاعات شرکت‌کنندگان.",stack:["Java","Data Structures","Heap","Hash Table"],repo:"https://github.com/re-ygh/event-management"}
],skills:"۰۴ / جعبه‌ابزار",skillsTitle:"جعبه‌ابزار",skillsAccent:"مهندسی من.",skillsSub:"مجموعه‌ای کاربردی که با توسعه محصول و حل مسائل واقعی شکل گرفته است.",groups:[
  ["فرانت‌اند","JavaScript (ES6+)","React","Next.js","HTML5 / CSS3","Tailwind CSS","طراحی واکنش‌گرا و راست‌چین (RTL)"],
  ["بک‌اند و APIها","Node.js","Next.js Server/API","Python","FastAPI","REST APIs","Prisma ORM","Zod / OpenAPI / JWT"],
  ["داده و معماری","PostgreSQL","SQL","طراحی پایگاه داده","Redis","RabbitMQ","طراحی سیستم","مهاجرت پایگاه داده"],
  ["کیفیت و استقرار","Vitest","Playwright","pytest","CTest","Git / GitHub","GitHub Actions","Docker / Linux / Vercel"],
  ["هوش مصنوعی و بینایی ماشین","PyTorch","OpenCV","پردازش تصویر","Residual U-Net","یادگیری ماشین"],
  ["سیستم‌ها و زبان‌ها","Java","Spring Boot","C++17","CMake","Java Sockets","Unix Domain Sockets"]
 ],education:"۰۵ / تحصیلات",educationTitle:"یادگیری،",educationAccent:"همیشه ادامه دارد.",degree:"کارشناسی مهندسی کامپیوتر",university:"دانشگاه گیلان",period:"۱۴۰۲ — ۱۴۰۶",languageTitle:"زبان‌ها",persian:"فارسی — زبان مادری",english:"انگلیسی — مسلط",certs:"گواهی‌ها و دوره‌ها",certText:"نمونه‌ای از گواهی‌ها و دوره‌های فنی گذرانده‌شده در مکتب‌خونه، LinkedIn Learning و دانشگاه گیلان.",certificatesTitle:"گواهی‌ها و دوره‌ها",certificatesIntro:"مروری تصویری بر دوره‌های تکمیل‌شده، آموخته‌های فنی و فعالیت‌های دانشگاهی.",certificates:[
  {id:"network-plus",name:"اصول شبکه (Network+)",issuer:"مکتب‌خونه",detail:"دوره ۲۰ ساعته · تکمیل‌شده در ۲ فروردین ۱۴۰۵",image:0},
  {id:"intro-network",name:"درک مقدماتی شبکه",issuer:"مکتب‌خونه",detail:"دوره ۴ ساعته · تکمیل‌شده در ۳ فروردین ۱۴۰۵",image:1},
  {id:"devops",name:"DevOps and Modern Infrastructure",issuer:"دانشگاه گیلان · گروه مهندسی کامپیوتر",detail:"گواهی حضور در سمینار · ۶ اردیبهشت ۱۴۰۴ · شناسه 13008",image:2},
  {id:"ai-foundations",name:"Artificial Intelligence Foundations: Machine Learning",issuer:"LinkedIn Learning",detail:"تکمیل‌شده در ۱۴ خرداد ۱۴۰۴ · مدت: ۱ ساعت و ۵۰ دقیقه",image:3},
  {id:"react-js",name:"فریم‌ورک React JS",issuer:"مکتب‌خونه",detail:"دوره ۷ ساعته · تکمیل‌شده در ۲۹ مرداد ۱۴۰۴",image:4}
],contactLabel:"۰۶ / ارتباط با من",contactTitle:"ایده‌ای داری؟",contactAccent:"بیا به واقعیت تبدیلش کنیم.",contactText:"مشتاق همکاری ریموت، پروژه‌های مشترک و گفت‌وگو درباره ساخت محصولات ارزشمندم.",email:"ارسال ایمیل",footer:"از کنجکاوی آغاز شده؛ با هدف ساخته شده.",resume:"دریافت رزومه",language:"English"
 }
};
export default function Home(){
 useOrbitalHero();
 const [lang,setLang]=useState<Lang>("en");
 const [theme,setTheme]=useState<"dark"|"light">("dark");
 const [ropePull,setRopePull]=useState(0);
 const [ropeOffset,setRopeOffset]=useState(0);
 const [ropeDragging,setRopeDragging]=useState(false);
 const ropeStart=useRef({x:0,y:0,pull:0});
 const ropeDraggingRef=useRef(false);
 const ropeTriggered=useRef(false);
 const ropeSpringFrame=useRef<number|null>(null);
 const [filter,setFilter]=useState("all");
 const [menu,setMenu]=useState(false);
 const [selected,setSelected]=useState<string|null>(null);
 const [selectedCertificateIndex,setSelectedCertificateIndex]=useState<number|null>(null);
 const [galleryStates,setGalleryStates]=useState<Record<string,{index:number;from:number|null;direction:"left"|"right"}>>({});
 const changeGallery=(id:string,count:number,delta:-1|1)=>{
  setGalleryStates(current=>{
   const state=current[id]??{index:0,from:null,direction:"left" as const};
   if(state.from!==null||count<2)return current;
   const next=(state.index+delta+count)%count;
   return {...current,[id]:{index:next,from:state.index,direction:delta<0?"right":"left"}};
  });
 };
 const finishGalleryTransition=(id:string)=>{
  setGalleryStates(current=>{
   const state=current[id];
   if(!state||state.from===null)return current;
   return {...current,[id]:{...state,from:null}};
  });
 };

 const t=copy[lang]; const rtl=lang==="fa";
 const visible=useMemo(()=>t.items.filter(p=>filter==="all"||p.category===filter),[t.items,filter]);
 const selectedProject=[...t.items,...t.academicItems].find(p=>p.id===selected);
 const selectedProjectLiveUrl=selectedProject&&"url" in selectedProject&&typeof selectedProject.url==="string"?selectedProject.url:undefined;
 const selectedCertificate=selectedCertificateIndex===null?undefined:t.certificates.find(c=>c.image===selectedCertificateIndex);
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=rtl?"rtl":"ltr"},[lang,rtl]);
 useEffect(()=>{const saved=window.localStorage.getItem("portfolio-theme");if(saved==="light")setTheme("light")},[]);
 useEffect(()=>{window.localStorage.setItem("portfolio-theme",theme)},[theme]);
 const toggleTheme=()=>{
  const nextTheme=theme==="dark"?"light":"dark";
  const handle=document.querySelector<HTMLElement>(".rope-handle");
  const bounds=handle?.getBoundingClientRect();
  const originX=bounds?bounds.left+bounds.width/2:window.innerWidth-38;
  const originY=bounds?bounds.top+bounds.height/2:110;
  document.documentElement.style.setProperty("--theme-origin-x",originX+"px");
  document.documentElement.style.setProperty("--theme-origin-y",originY+"px");
  const transitionDocument=document as Document & {startViewTransition?: (callback:()=>void)=>{finished:Promise<void>}};
  if(typeof transitionDocument.startViewTransition==="function"){
   const transition=transitionDocument.startViewTransition(()=>flushSync(()=>setTheme(nextTheme)));
   void transition.finished.catch(()=>undefined);
  }else setTheme(nextTheme);
 };
 const onRopePointerDown=(event:ReactPointerEvent<HTMLButtonElement>)=>{event.preventDefault();if(ropeSpringFrame.current!==null){cancelAnimationFrame(ropeSpringFrame.current);ropeSpringFrame.current=null}ropeDraggingRef.current=true;ropeTriggered.current=false;setRopeDragging(true);ropeStart.current={x:event.clientX,y:event.clientY,pull:ropePull};event.currentTarget.setPointerCapture(event.pointerId)};
 const onRopePointerMove=(event:ReactPointerEvent<HTMLButtonElement>)=>{
  if(!ropeDraggingRef.current)return;
  const pull=Math.max(0,Math.min(150,ropeStart.current.pull+event.clientY-ropeStart.current.y));
  const offset=Math.max(-38,Math.min(38,(event.clientX-ropeStart.current.x)*.58));
  setRopePull(pull);setRopeOffset(offset);
  if(pull>=78&&!ropeTriggered.current){ropeTriggered.current=true;toggleTheme()}
 };
 const finishRopeDrag=()=>{
  if(!ropeDraggingRef.current)return;
  ropeDraggingRef.current=false;
  let pull=ropePull,offset=ropeOffset,pullVelocity=0,offsetVelocity=0,last=performance.now();
  const springHome=(now:number)=>{
   const dt=Math.min((now-last)/1000,.032);last=now;
   pullVelocity+=(-118*pull-17*pullVelocity)*dt;pull+=pullVelocity*dt;
   offsetVelocity+=(-150*offset-19*offsetVelocity)*dt;offset+=offsetVelocity*dt;
   if(Math.abs(pull)<.45&&Math.abs(pullVelocity)<.9&&Math.abs(offset)<.45&&Math.abs(offsetVelocity)<.9){
    setRopePull(0);setRopeOffset(0);setRopeDragging(false);ropeSpringFrame.current=null;return;
   }
   setRopePull(Math.max(0,pull));setRopeOffset(offset);ropeSpringFrame.current=requestAnimationFrame(springHome);
  };
  ropeSpringFrame.current=requestAnimationFrame(springHome);
 };
 const onRopeClick=(event:ReactMouseEvent<HTMLButtonElement>)=>{if(event.detail===0)toggleTheme()};
 useEffect(()=>()=>{if(ropeSpringFrame.current!==null)cancelAnimationFrame(ropeSpringFrame.current)},[]);
 useEffect(()=>{
  const wrap=document.querySelector<HTMLElement>(".availability-wrap");
  const badge=wrap?.querySelector<HTMLElement>(".availability-badge");
  const bird=wrap?.querySelector<HTMLElement>(".availability-bird-flight");
  let hunting=false;
  const onMove=(event:MouseEvent)=>{
   if(!wrap||!badge||!bird||!window.matchMedia("(pointer: fine)").matches||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const rect=wrap.getBoundingClientRect();
   const cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;
   const dx=event.clientX-cx,dy=event.clientY-cy;
   const distance=Math.hypot(dx,dy);
   if(distance<190){
    const ux=distance>1?dx/distance:1,uy=distance>1?dy/distance:0;
    const px=event.clientX-rect.left-ux*31;
    const py=event.clientY-rect.top-uy*25;
    bird.style.setProperty("--bird-x",px+"px");
    bird.style.setProperty("--bird-y",py+"px");
    bird.style.setProperty("--bird-angle",Math.atan2(dy,dx)+"rad");
    if(!hunting){hunting=true;wrap.classList.add("bird-hunt")}
   }else if(distance>235&&hunting){
    hunting=false;wrap.classList.remove("bird-hunt");
   }
  };
  const onPointerLeave=()=>{hunting=false;wrap?.classList.remove("bird-hunt")};
  window.addEventListener("mousemove",onMove,{passive:true});
  window.addEventListener("blur",onPointerLeave);
  const els=document.querySelectorAll(".reveal");
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("shown");io.unobserve(e.target)}}),{threshold:.1});
  els.forEach(e=>io.observe(e));
  return()=>{
   window.removeEventListener("mousemove",onMove);
   window.removeEventListener("blur",onPointerLeave);
   io.disconnect();
  };
 },[lang]);
  useEffect(()=>{
  if(!window.matchMedia("(pointer: fine)").matches||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const root=document.querySelector<HTMLElement>(".site");
  if(!root)return;
  const selector='button:not(.rope-handle), a.btn, .nav-links a, .project-links a, .project-links button, .skill-card, .skill-card label, .project-info .tags span, .modal .tags span, .hero-art .glass-sphere, .hero-art .floating-chip';
  let controls:HTMLElement[]=[];
  const refreshControls=()=>{
   controls=Array.from(root.querySelectorAll<HTMLElement>(selector));
   controls.forEach(control=>control.classList.add("magnetic-control"));
  };
  const resetControls=()=>{
   controls.forEach(control=>{
    if(control.classList.contains("chip-in-flight"))return;
    control.style.setProperty("--mag-x","0px");
    control.style.setProperty("--mag-y","0px");
    control.classList.remove("magnetic-active");
   });
  };
  refreshControls();
  const observer=new MutationObserver(refreshControls);
  observer.observe(root,{childList:true,subtree:true});
  let pointerX=0,pointerY=0,frame=0;
  const updateMagnetism=()=>{
   frame=0;
   controls.forEach(control=>{
    if(control.classList.contains("chip-in-flight"))return;
    const rect=control.getBoundingClientRect();
    const centerX=rect.left+rect.width/2;
    const centerY=rect.top+rect.height/2;
    const dx=pointerX-centerX,dy=pointerY-centerY;
    const distance=Math.hypot(dx,dy);
    const radius=142;
    if(distance>=radius){control.style.setProperty("--mag-x","0px");control.style.setProperty("--mag-y","0px");control.classList.remove("magnetic-active");return}
    const strength=Math.pow(1-distance/radius,1.55);
    const pull=Math.min(8.5,distance*.14*strength);
    const ratio=distance===0?0:pull/distance;
    control.classList.add("magnetic-active");
    control.style.setProperty("--mag-x",(dx*ratio).toFixed(2)+"px");
    control.style.setProperty("--mag-y",(dy*ratio).toFixed(2)+"px");
   });
  };
  const onPointerMove=(event:PointerEvent)=>{
   if(event.pointerType==="touch")return;
   pointerX=event.clientX;pointerY=event.clientY;
   if(!root.contains(event.target as Node)){resetControls();return}
   if(!frame)frame=requestAnimationFrame(updateMagnetism);
  };
  const onLeave=()=>resetControls();
  window.addEventListener("pointermove",onPointerMove,{passive:true});
  window.addEventListener("blur",onLeave);
  document.addEventListener("mouseleave",onLeave);
  return()=>{
   window.removeEventListener("pointermove",onPointerMove);
   window.removeEventListener("blur",onLeave);
   document.removeEventListener("mouseleave",onLeave);
   observer.disconnect();
   if(frame)cancelAnimationFrame(frame);
   resetControls();
  };
 },[]);
 const navIds=["about","experience","projects","skills","education","contact"];
 return <div className={`site ${theme} ${rtl?"rtl":"ltr"}`} dir={rtl?"rtl":"ltr"}>
  <div className="ambient"><i/><i/><i/></div><div className="grain"/>
  <header className="navbar">
   <a className="brand" href="#home"><span className="brand-icon">R.</span><span>REZA YAGHOUBI</span></a>
   <nav className={menu?"nav-links open":"nav-links"}>{t.nav.map((n,i)=><a key={n} href={`#${navIds[i]}`} onClick={()=>setMenu(false)}>{n}</a>)}</nav>
   <div className="nav-actions"><button className="lang-btn" onClick={()=>setLang(rtl?"en":"fa")}>{t.language}</button><button className="icon-btn mobile-menu" onClick={()=>setMenu(!menu)} aria-label={rtl?"منو":"Menu"}>{menu?<X size={17}/>:<Menu size={17}/>}</button></div>
      <div className={"rope-control"+(ropeDragging?" dragging":"")} aria-label={rtl?"طناب تغییر تم":"Theme switch rope"}>
   <svg className="rope-svg" viewBox="0 0 100 270" aria-hidden="true">
    <defs><linearGradient id="rope-metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#76634d"/><stop offset=".48" stopColor="#f4d9a8"/><stop offset="1" stopColor="#9b7950"/></linearGradient></defs>
    <path d={"M50 3 C50 25 "+(50+ropeOffset*.06)+" 45 "+(50+ropeOffset*.18)+" 65 C"+(50+ropeOffset*.32)+" "+(78+ropePull*.2)+" "+(50+ropeOffset*.78)+" "+(92+ropePull*.72)+" "+(50+ropeOffset)+" "+(105+ropePull)} fill="none" stroke="rgba(0,0,0,.42)" strokeWidth="5" strokeLinecap="round"/>
    <path d={"M50 3 C50 25 "+(50+ropeOffset*.06)+" 45 "+(50+ropeOffset*.18)+" 65 C"+(50+ropeOffset*.32)+" "+(78+ropePull*.2)+" "+(50+ropeOffset*.78)+" "+(92+ropePull*.72)+" "+(50+ropeOffset)+" "+(105+ropePull)} fill="none" stroke="url(#rope-metal)" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="50" cy="3" r="4" fill="#b79b72" stroke="#f4d9a8" strokeWidth="1"/>
    <circle cx={50+ropeOffset} cy={105+ropePull} r="3.5" fill="#f5d7a6"/>
   </svg>
   <button className="rope-handle" style={{top:(105+ropePull)+"px",left:"calc(50% + "+ropeOffset+"px)"}} onPointerDown={onRopePointerDown} onPointerMove={onRopePointerMove} onPointerUp={finishRopeDrag} onPointerCancel={finishRopeDrag} onClick={onRopeClick} aria-label={rtl?(theme==="dark"?"برای تغییر به حالت روشن بکش":"برای تغییر به حالت تیره بکش"):(theme==="dark"?"Pull down to switch to light mode":"Pull down to switch to dark mode")} title={rtl?(theme==="dark"?"برای حالت روشن بکش":"برای حالت تیره بکش"):(theme==="dark"?"Pull for Light Mode":"Pull for Dark Mode")}>
    <span className="rope-handle-core" key={theme}>{theme==="dark"?<Sun size={15} strokeWidth={1.8}/>:<Moon size={15} strokeWidth={1.8}/>}</span>
   </button>
   <span className="rope-label">{rtl?(theme==="dark"?"برای حالت روشن بکش":"برای حالت تیره بکش"):(theme==="dark"?"PULL FOR LIGHT":"PULL FOR DARK")}</span>
  </div>
  </header>
  <main id="home">
   <section className="hero wrap">
    <div className="hero-copy">
     <div className="availability-wrap"><button type="button" className={"eyebrow availability-badge"+(rtl?" availability-badge-fa":"")} onClick={e=>{const wrap=e.currentTarget.parentElement;if(!wrap)return;wrap.classList.remove("bird-tap");void wrap.offsetWidth;wrap.classList.add("bird-tap");window.setTimeout(()=>wrap.classList.remove("bird-tap"),720)}} aria-label={rtl?"آماده همکاری ریموت":"Available for remote opportunities"}><span className="pulse availability-dot"/><span className="availability-text">{t.available}</span></button><span className="availability-bird-flight" aria-hidden="true"><svg className="availability-bird" viewBox="0 0 100 72"><g className="bird-tail"><path d="M23 43 6 32 13 47 5 56 28 51Z" fill="currentColor"/><path d="m22 44-9 12 18-5" fill="currentColor" opacity=".82"/></g><path className="bird-body" d="M18 43c8-2 13-8 17-16 5-9 14-14 24-12 9 1 15 8 17 17-3 12-14 21-28 23-12 2-23-3-30-12Z" fill="currentColor"/><g className="bird-wing"><path d="M37 34C34 22 42 7 57 3c-2 12 3 23 15 29-10 8-24 10-35 2Z" fill="currentColor"/><path d="M42 31c4-9 11-17 20-22" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" opacity=".28"/><path d="M43 34c7-5 14-8 22-8" fill="none" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" opacity=".18"/></g><path d="M57 16c6-4 15-2 19 4 2 3 3 7 2 11-5 5-13 6-19 2-5-3-7-10-2-17Z" fill="currentColor"/><circle cx="69" cy="19" r="2.1" fill="#241b18"/><circle cx="69.6" cy="18.3" r=".65" fill="#fff" opacity=".75"/><path d="m43 53-2 7m9-7 1 7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/><path d="m39 60-4 1m15-1 4 1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></span></div>
     <h1>{t.titleA}<br/>{t.titleB} <span className="gradient">{t.titleC}</span></h1>
     <p className="lead">{t.intro}</p>
     <div className="hero-buttons"><a className="btn primary" href="#projects">{t.work}<ArrowUpRight size={16}/></a><a className="btn secondary" href="#contact">{t.contact}<ArrowUpRight size={16}/></a></div>
     <div className="hero-stats"><div><b>{t.focus}</b><span>{t.focusSub}</span></div><div><b>{t.build}</b><span>{t.buildSub}</span></div><div><b>{t.remote}</b><span>{t.remoteSub}</span></div></div>
    </div>
    <div className="hero-art" aria-label="Animated orbital planet with rotating horizontal rings">
     <div className="orbit orbit-one"><span className="orbit-satellite"/></div>
     <div className="orbit orbit-two"><span className="orbit-satellite"/></div>
     <div className="glass-sphere">
      <canvas className="planet-city-lights" aria-hidden="true"/>
      <div className="sphere-shine"/>
     </div>
     <div className="floating-chip chip-one glass"><Sparkles size={15}/><div><b>{t.chipOne}</b><small>{t.chipOneSub}</small></div></div>
     <div className="floating-chip chip-two glass"><Code2 size={15}/><div><b>{t.chipTwo}</b><small>{t.chipTwoSub}</small></div></div>
     <div className="floating-chip chip-three glass"><Layers3 size={15}/><div><b>{t.chipThree}</b><small>{t.chipThreeSub}</small></div></div>
    </div>
   </section>
   <div className="ticker" aria-label={rtl?"حوزه‌های تخصصی":"Areas of focus"}><div className="ticker-track"><div className="ticker-sequence">{t.ticker.map((x,i)=><span key={i}>{x}<i>✳</i></span>)}</div><div className="ticker-sequence" aria-hidden="true">{t.ticker.map((x,i)=><span key={i}>{x}<i>✳</i></span>)}</div></div></div>
   <section className="section wrap reveal" id="about"><div className="section-heading"><div><small>{t.aboutLabel}</small><h2>{t.aboutTitle}<br/><em>{t.aboutAccent}</em></h2></div><p>{t.aboutSub}</p></div><div className="about-grid"><p className="body-copy">{t.aboutText}</p></div></section>
   <section className="section wrap reveal" id="experience"><div className="section-heading"><div><small>{t.experience}</small><h2>{t.experienceTitle}<br/><em>{t.experienceAccent}</em></h2></div><p>{t.experienceSub}</p></div><div className="experience-grid">{t.jobs.map((j,i)=><article className="experience-card glass" key={j[2]+"-"+j[1]+"-"+i}><div className="job-index">0{i+1}</div><div className="job-content"><small>{j[0]}</small><h3>{j[1]}</h3><b>{j[2]}</b><p>{j[3]}</p></div><ArrowUpRight className="job-arrow" size={17}/></article>)}</div></section>
   <section className="section wrap reveal" id="projects">
    <div className="section-heading"><div><small>{t.projects}</small><h2>{t.projectsTitle}<br/><em>{t.projectsAccent}</em></h2></div><p>{t.projectsSub}</p></div>
    <div className="filters">{[["all",t.all],["product",t.product],["frontend",t.frontend]].map(([k,v])=><button key={k} className={filter===k?"active":""} onClick={()=>setFilter(k)}>{v}</button>)}</div>
    <div className="project-grid">{visible.map((p,i)=>{
     const gallery="gallery" in p&&p.gallery?p.gallery:null;
     const galleryState=galleryStates[p.id]??{index:0,from:null,direction:"left" as const};
     const galleryPosition=(index:number)=>((gallery&&gallery.count>1?(index/(gallery.count-1))*100:0)+"% center");
     return <article className={"project-card glass "+(p.visual||"")} key={p.id}>
      <div className={"project-art art-"+p.id+" has-gallery"+(gallery?" has-screenshots":"")}>
       <div className="art-grid"/>
       <div className="art-window has-gallery-window">
        <div className="window-bar"><i/><i/><i/><span>{p.name}</span><small>{gallery?String(galleryState.index+1).padStart(2,"0")+" / "+String(gallery.count).padStart(2,"0"):(rtl?"پیش‌نمایش":"PREVIEW")}</small></div>
        <div className="window-content has-gallery-content">
         <div className="project-gallery-viewport">
          {gallery?<>{galleryState.from!==null&&<div className={"project-gallery-slide gallery-exit-"+galleryState.direction} style={{backgroundImage:"url("+gallery.src+")",backgroundPosition:galleryPosition(galleryState.from)}}/>}
           <div className={"project-gallery-slide "+(galleryState.from!==null?"gallery-enter-"+galleryState.direction:"")} style={{backgroundImage:"url("+gallery.src+")",backgroundPosition:galleryPosition(galleryState.index)}} onAnimationEnd={galleryState.from!==null?()=>finishGalleryTransition(p.id):undefined}/>
          </>:<div className="project-gallery-placeholder">
           <b>{p.id==="uniapp"?(rtl?"مدیریت زندگی دانشگاهی.":"Your academic life."):p.id==="minewear"?"MINE / WEAR":p.id==="amazon"?(rtl?"خرید آنلاین، ساده‌تر.":"Shopping, simplified."):p.id==="movieapp"?(rtl?"فیلم بعدی‌ات را پیدا کن.":"Find your next watch."):p.name}</b>
           <small>{rtl?"تصاویر این پروژه به‌زودی اضافه می‌شوند":"Project screenshots will be added soon"}</small>
           <div className="window-blocks"><i/><i/><i/></div>
          </div>}
          <div className="project-gallery-controls">
           <button type="button" className="gallery-arrow gallery-arrow-left" disabled={!gallery} onClick={()=>gallery&&changeGallery(p.id,gallery.count,1)} aria-label={rtl?"تصویر بعدی":"Next screenshot"} title={rtl?"تصویر بعدی":"Next screenshot"}><ChevronLeft size={16}/></button>
           <span className="gallery-progress">{gallery?String(galleryState.index+1).padStart(2,"0")+" / "+String(gallery.count).padStart(2,"0"):(rtl?"تصاویر به‌زودی":"IMAGES SOON")}</span>
           <button type="button" className="gallery-arrow gallery-arrow-right" disabled={!gallery} onClick={()=>gallery&&changeGallery(p.id,gallery.count,-1)} aria-label={rtl?"تصویر قبلی":"Previous screenshot"} title={rtl?"تصویر قبلی":"Previous screenshot"}><ChevronRight size={16}/></button>
          </div>
         </div>
        </div>
       </div>
       <span className="project-no">0{i+1}</span>
      </div>
      <div className="project-info"><small>{p.type}</small><h3>{p.name}</h3><p>{p.desc}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-links"><button onClick={()=>setSelected(p.id)}>{t.caseStudy}<ArrowUpRight size={14}/></button>{p.url&&<a href={p.url} target="_blank" rel="noreferrer">{t.live}<ExternalLink size={12}/></a>}{p.repo&&<a href={p.repo} target="_blank" rel="noreferrer">{t.github}<Github size={13}/></a>}</div></div>
     </article>;
    })}</div>
    <div className="academic-section">
     <div className="academic-heading"><div><small>{t.academicEyebrow}</small><h3>{t.academicTitle}</h3></div><p>{t.academicSub}</p></div>
     <div className="academic-grid">{t.academicItems.map((p,i)=><article className="academic-card glass" key={p.id}>
      <div className="academic-meta"><span>0{i+1}</span><span>{p.type}</span></div>
      <h4>{p.name}</h4><p>{p.desc}</p>
      <div className="tags">{p.stack.slice(0,4).map(s=><span key={s}>{s}</span>)}</div>
      <div className="academic-links"><button onClick={()=>setSelected(p.id)}>{t.caseStudy}<ArrowUpRight size={12}/></button><a href={p.repo} target="_blank" rel="noreferrer">{t.github}<Github size={12}/></a></div>
     </article>)}</div>
    </div>
   </section>
   <section className="section wrap reveal" id="skills"><div className="section-heading"><div><small>{t.skills}</small><h2>{t.skillsTitle}<br/><em>{t.skillsAccent}</em></h2></div><p>{t.skillsSub}</p></div><div className="skill-grid">{t.groups.map((g,i)=><article className="skill-card glass" key={g[0]}><span>0{i+1} /</span><h3>{g[0]}</h3><div>{g.slice(1).map(s=><label key={s}>{s}</label>)}</div></article>)}</div></section>
   <section className="section wrap reveal" id="education">
    <div className="section-heading"><div><small>{t.education}</small><h2>{t.educationTitle}<br/><em>{t.educationAccent}</em></h2></div><p>{t.period}</p></div>
    <div className="education-grid">
     <article className="education-card glass education-university-card"><img className="education-university-logo" src="/university-guilan-logo.webp" alt={rtl?"نشان دانشگاه گیلان":"University of Guilan logo"} width={138} height={138}/><small>{t.degree}</small><h3>{t.university}</h3><span>{t.period}</span></article>
     <article className="education-card glass"><Globe2 size={22}/><small>{t.languageTitle}</small><h3>{t.persian}</h3><h3>{t.english}</h3></article>
     <article className="education-card glass"><BriefcaseBusiness size={22}/><small>{t.certs}</small><p>{t.certText}</p><a href="https://www.linkedin.com/in/reza-yaghoubi-81a761353/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13}/></a></article>
    </div>
    <div className="certificate-section">
     <div className="certificate-heading"><div><small>{t.certs}</small><h3>{t.certificatesTitle}</h3></div><p>{t.certificatesIntro}</p></div>
     <div className="certificate-grid">{t.certificates.map(cert=><article className="certificate-card glass" key={cert.id}>
      <button type="button" className={"certificate-image certificate-sprite cert-pos-"+cert.image} onClick={()=>setSelectedCertificateIndex(cert.image)} aria-label={(rtl?"نمایش تصویر مدرک: ":"View certificate: ")+cert.name} title={rtl?"برای بزرگ‌نمایی کلیک کنید":"Click to enlarge"}/>
      <div className="certificate-info"><small>{cert.issuer}</small><h4>{cert.name}</h4><p>{cert.detail}</p><button type="button" className="certificate-view" onClick={()=>setSelectedCertificateIndex(cert.image)}>{rtl?"مشاهده مدرک":"View certificate"} <ArrowUpRight size={13}/></button></div>
     </article>)}</div>
    </div>
   </section>
   <section className="section wrap reveal" id="contact"><div className="contact-panel glass"><small>{t.contactLabel}</small><h2>{t.contactTitle}<br/><em>{t.contactAccent}</em></h2><p>{t.contactText}</p><div className="contact-actions"><a className="btn primary" href="mailto:yaghoubi13.reza83@gmail.com"><Mail size={15}/>{t.email}<ArrowUpRight size={15}/></a><a className="btn secondary" href="https://t.me/Re_ygh" target="_blank" rel="noreferrer"><Send size={15}/>Telegram</a><a className="btn secondary" href="https://www.linkedin.com/in/reza-yaghoubi-81a761353/" target="_blank" rel="noreferrer"><Linkedin size={15}/>LinkedIn</a><a className="btn secondary" href="https://github.com/re-ygh" target="_blank" rel="noreferrer"><Github size={15}/>GitHub</a></div></div></section>
  </main>
  <footer className="wrap footer"><span>© {new Date().getFullYear()} Reza Yaghoubi</span><span>{t.footer}</span><a href="mailto:yaghoubi13.reza83@gmail.com">yaghoubi13.reza83@gmail.com</a></footer>
  {selectedProject&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="modal glass" dir={rtl?"rtl":"ltr"} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}><X size={18}/></button><small>{rtl?"پروژه / مطالعه موردی":"PROJECT / CASE STUDY"}</small><h2>{selectedProject.name}</h2><p>{selectedProject.desc}</p><div className="tags">{selectedProject.stack.map(s=><span key={s}>{s}</span>)}</div><div className="modal-links">{selectedProjectLiveUrl&&<a className="btn primary" href={selectedProjectLiveUrl} target="_blank" rel="noreferrer">{t.live}<ArrowUpRight size={14}/></a>}<a className="btn secondary" href={selectedProject.repo} target="_blank" rel="noreferrer">{t.github}<Github size={14}/></a></div></div></div>}
  {selectedCertificate&&<div className="modal-backdrop certificate-backdrop" onClick={()=>setSelectedCertificateIndex(null)}><div className="modal glass certificate-modal" dir={rtl?"rtl":"ltr"} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelectedCertificateIndex(null)} aria-label={rtl?"بستن":"Close"}><X size={18}/></button><small>{rtl?"گواهی / مدرک":"CERTIFICATE"}</small><h2>{selectedCertificate.name}</h2><p>{selectedCertificate.issuer} · {selectedCertificate.detail}</p><div className={"certificate-image-large certificate-sprite cert-pos-"+selectedCertificate.image} role="img" aria-label={selectedCertificate.name}/></div></div>}
 </div>;
}
