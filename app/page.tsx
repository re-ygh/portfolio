"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type MouseEvent as ReactMouseEvent } from "react";
import { flushSync } from "react-dom";
import { useOrbitalHero } from "./orbital-hero";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Github, Linkedin, Mail, Menu, Moon, Sun, X, Send, Globe2, Code2, Sparkles, ExternalLink, GraduationCap, BriefcaseBusiness, Layers3 } from "lucide-react";

type Lang = "en" | "fa";
const copy = {
 en: {
  nav:["About","Experience","Projects","Skills","Education","Contact"], available:"AVAILABLE FOR REMOTE OPPORTUNITIES", titleA:"Ideas into",titleB:"digital",titleC:"reality.", intro:"Hey, I'm Reza — a software engineer and full-stack developer who loves turning ambitious ideas into useful, reliable digital products.", work:"Explore my work",contact:"Let's connect",scroll:"SCROLL TO EXPLORE",focus:"Full-stack",focusSub:"Product engineering",build:"0 → 1",buildSub:"From idea to launch",remote:"Remote",remoteSub:"Global collaboration",ticker:["PRODUCT ENGINEERING","FULL-STACK DEVELOPMENT","SYSTEM DESIGN","CREATIVE TECHNOLOGY"],aboutLabel:"01 / ABOUT ME",aboutTitle:"Curious by nature.",aboutAccent:"Builder by choice.",aboutSub:"I care about the whole journey — from the first idea to the final product.",aboutText:"I enjoy turning complex ideas into simple, useful digital products. My interests span full-stack development, application architecture, user experience, and the details that make software feel effortless. I learn by building, experimenting, and solving real problems.",stat1:"From idea to launch",stat2:"Always learning",stat3:"Product ownership",stat4:"Global collaboration",experience:"02 / EXPERIENCE",experienceTitle:"Building things",experienceAccent:"that matter.",experienceSub:"Hands-on engineering across real products, freelance work, and academia.",jobs:[
  ["2026 — Present","Teaching Assistant","University of Guilan","Artificial Intelligence — supporting students and course activities."],
  ["Academic role","Teaching Assistant — Operating Systems","University of Guilan","Operating Systems — assisting students with course topics and exercises."],
  ["2026 — Present","Full-stack Developer","MineWear","End-to-end e-commerce engineering: storefront, backend, database, payments, inventory, testing and production operations."],
  ["Independent Product","Founder & Full-stack Developer","UniApp","Building a multi-semester academic management platform, from product architecture to APIs, access control, testing and deployment."],
  ["Freelance","Developer","SafariiStore","Diagnosed and fixed a checkout payment redirect/callback issue affecting customers referred from Torob."]
 ],projects:"03 / SELECTED WORK",projectsTitle:"Selected",projectsAccent:"projects.",projectsSub:"A closer look at products, engineering challenges, and experiments.",all:"All",product:"Products & e-commerce",frontend:"Frontend",academicEyebrow:"03.1 / UNIVERSITY & ACADEMIC WORK",academicTitle:"Academic projects",academicSub:"A quieter collection of university, research, and systems projects from my engineering journey.",caseStudy:"Explore case study",live:"Visit live",github:"Source code",items:[
  {id:"uniapp",name:"UniApp",type:"PRODUCT · INDEPENDENT",desc:"A multi-semester academic platform bringing schedules, courses, assignments, exams, grades, GPA and student workflows together.",stack:["Next.js","React","PostgreSQL","Prisma","Zod","OpenAPI","Vitest","Playwright"],url:"https://myuniapp.ir",repo:"https://github.com/re-ygh/UniApp",category:"product",visual:"uni"},
  {id:"minewear",name:"MineWear",type:"E-COMMERCE · PRODUCTION",desc:"End-to-end fashion e-commerce platform: product catalog, variants, inventory, cart, wishlist, discounts, checkout, payments and admin workflows.",stack:["Next.js","React","Prisma","PostgreSQL","ZarinPal","TorobPay","Playwright","GitHub Actions"],url:"https://minewear.ir",repo:"https://github.com/re-ygh/mine-wear-src",category:"product",gallery:{src:"/projects/minewear-gallery.webp",count:6}},
  {id:"amazon",name:"Amazon Shopping Project",type:"E-COMMERCE · JAVASCRIPT",desc:"An Amazon-inspired shopping experience with dynamic product listings, search and filtering, cart and quantity updates, checkout, order history, delivery tracking, and Jasmine-based tests.",stack:["JavaScript","HTML5 / CSS3","Fetch / XHR","JSON","Jasmine"],repo:"https://github.com/re-ygh/javascript-amazon-project",category:"product",visual:"amazon"},
  {id:"movieapp",name:"Movie App",type:"FRONTEND · REACT APPLICATION",desc:"A movie discovery app for browsing trending titles and exploring films, with Appwrite-backed search analytics and a component-driven React interface.",stack:["React","Vite","Tailwind CSS","Appwrite","JavaScript","ESLint"],repo:"https://github.com/re-ygh/Movie-App-withREACT",category:"frontend",visual:"movieapp"},
  {id:"mobyar",name:"Mobyar",type:"TEAM PROJECT · FULL-STACK",desc:"Integrated mobile store and repair-center management system covering sales, orders, inventory and repair workflows.",stack:["Python","FastAPI","React","PostgreSQL","SQLAlchemy","Docker"],repo:"https://github.com/re-ygh/mobyar",category:"product"}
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
],skills:"04 / TOOLKIT",skillsTitle:"Tools of the",skillsAccent:"trade.",skillsSub:"A practical toolkit built through shipping projects and solving real problems.",groups:[
  ["Frontend","JavaScript (ES6+)","TypeScript","React","Next.js","HTML5 / CSS3","Tailwind CSS","Responsive & RTL UI"],
  ["Backend & APIs","Node.js","Next.js Server/API","Python","FastAPI","REST APIs","Prisma ORM","Zod / OpenAPI / JWT"],
  ["Data & Architecture","PostgreSQL","SQL","Database Design","Redis","RabbitMQ","System Design","Database Migrations"],
  ["Quality & Delivery","Vitest","Playwright","pytest","CTest","Git / GitHub","GitHub Actions","Docker / Linux / Vercel"],
  ["AI & Computer Vision","PyTorch","OpenCV","Image Processing","Residual U-Net","Machine Learning"],
  ["Systems & Languages","Java","Spring Boot","C++17","CMake","Java Sockets","Unix Domain Sockets"]
 ],education:"05 / EDUCATION",educationTitle:"Learning is",educationAccent:"a constant.",degree:"B.Sc. in Computer Engineering",university:"University of Guilan",period:"2023 — 2027",languageTitle:"Languages",persian:"Persian — Native",english:"English — Fluent",certs:"Certificates & Courses",certText:"Selected learning certificates and technical courses completed through Maktabkhooneh, LinkedIn Learning, and Guilan University.",certificatesTitle:"Certificates & Courses",certificatesIntro:"A visual record of completed courses, technical learning, and academic participation.",certificates:[
  {id:"network-plus",name:"Network+ Fundamentals",issuer:"Maktabkhooneh",detail:"20-hour course · Completed 1405/01/02",image:0},
  {id:"intro-network",name:"Introductory Networking",issuer:"Maktabkhooneh",detail:"4-hour course · Completed 1405/01/03",image:1},
  {id:"devops",name:"DevOps and Modern Infrastructure",issuer:"University of Guilan · Computer Engineering Department",detail:"Seminar participation · April 26, 2025 · Certificate ID: 13008",image:2},
  {id:"ai-foundations",name:"Artificial Intelligence Foundations: Machine Learning",issuer:"LinkedIn Learning",detail:"Completed June 4, 2025 · 1 hour 50 minutes",image:3},
  {id:"react-js",name:"React JS Framework",issuer:"Maktabkhooneh",detail:"7-hour course · Completed 1404/05/29",image:4}
],contactLabel:"06 / GET IN TOUCH",contactTitle:"Have an idea?",contactAccent:"Let's make it real.",contactText:"I'm open to remote opportunities, interesting collaborations, and conversations about building great products.",email:"Email me",footer:"Crafted with curiosity. Built with intention.",resume:"Download CV",language:"فارسی"
 },
 fa: {
  nav:["درباره من","سوابق","پروژه‌ها","مهارت‌ها","تحصیلات","ارتباط"],available:"آماده همکاری ریموت",titleA:"ایده‌ها را به",titleB:"تجربه‌های",titleC:"دیجیتال تبدیل می‌کنم.",intro:"سلام، من رضا هستم؛ مهندس نرم‌افزار و توسعه‌دهنده فول‌استک که از تبدیل ایده‌های بزرگ به محصولات دیجیتال کاربردی و قابل‌اعتماد لذت می‌برم.",work:"مشاهده پروژه‌ها",contact:"ارتباط با من",scroll:"برای کشف بیشتر اسکرول کنید",focus:"توسعه فول‌استک",focusSub:"مهندسی محصول",build:"از صفر تا یک",buildSub:"از ایده تا انتشار",remote:"ریموت",remoteSub:"همکاری بین‌المللی",ticker:["مهندسی محصول","توسعه فول‌استک","طراحی سیستم","فناوری خلاق"],aboutLabel:"۰۱ / درباره من",aboutTitle:"ذاتاً کنجکاو؛",aboutAccent:"در عمل سازنده.",aboutSub:"برای من تمام مسیر اهمیت دارد؛ از اولین ایده تا محصول نهایی.",aboutText:"از تبدیل ایده‌های پیچیده به محصولات دیجیتال ساده و کاربردی لذت می‌برم. حوزه علاقه‌مندی من توسعه فول‌استک، معماری اپلیکیشن، تجربه کاربری و جزئیاتی است که نرم‌افزار را روان و لذت‌بخش می‌کنند. با ساختن، آزمایش کردن و حل مسائل واقعی یاد می‌گیرم.",stat1:"از ایده تا انتشار",stat2:"یادگیری مداوم",stat3:"مالکیت محصول",stat4:"همکاری بین‌المللی",experience:"۰۲ / سوابق حرفه‌ای",experienceTitle:"ساختن چیزهایی",experienceAccent:"که اهمیت دارند.",experienceSub:"تجربه عملی در توسعه محصولات واقعی، پروژه‌های فریلنس و فعالیت دانشگاهی.",jobs:[
  ["۱۴۰۵ تاکنون","دستیار آموزشی","دانشگاه گیلان","دستیار آموزشی درس هوش مصنوعی و همراهی در فعالیت‌های آموزشی."],
  ["فعالیت دانشگاهی","دستیار آموزشی درس سیستم‌عامل","دانشگاه گیلان","درس سیستم‌عامل — همراهی دانشجویان در مباحث درس و تمرین‌ها."],
  ["۱۴۰۵ تاکنون","توسعه‌دهنده فول‌استک","MineWear","مهندسی کامل فروشگاه اینترنتی؛ از فرانت‌اند و بک‌اند تا پایگاه داده، پرداخت، موجودی، تست و عملیات محیط واقعی."],
  ["محصول مستقل","بنیان‌گذار و توسعه‌دهنده فول‌استک","UniApp","توسعه پلتفرم مدیریت تحصیلی چندترمی؛ از معماری محصول تا API، کنترل دسترسی، تست و استقرار."],
  ["فریلنسری","توسعه‌دهنده","SafariiStore","عیب‌یابی و اصلاح مسیر بازگشت و Callback درگاه پرداخت برای سفارش‌های ارجاع‌شده از ترب."]
 ],projects:"۰۳ / پروژه‌های منتخب",projectsTitle:"پروژه‌های",projectsAccent:"منتخب.",projectsSub:"نگاهی دقیق‌تر به محصولات، چالش‌های مهندسی و تجربه‌ها.",all:"همه",product:"محصولات و فروشگاه‌ها",frontend:"فرانت‌اند",academicEyebrow:"۰۳.۱ / پروژه‌های دانشگاهی و پژوهشی",academicTitle:"پروژه‌های دانشگاهی",academicSub:"مجموعه‌ای از پروژه‌های درسی، پژوهشی و مهندسی سیستم در مسیر یادگیری و تجربه عملی من.",caseStudy:"جزئیات پروژه",live:"مشاهده محصول",github:"کد منبع",items:[
  {id:"uniapp",name:"UniApp",type:"محصول مستقل · پلتفرم وب",desc:"پلتفرم مدیریت تحصیلی چندترمی شامل برنامه هفتگی، درس‌ها، تکالیف، آزمون‌ها، نمرات، معدل و گردش‌کارهای دانشجویی.",stack:["Next.js","React","PostgreSQL","Prisma","Zod","OpenAPI","Vitest","Playwright"],url:"https://myuniapp.ir",repo:"https://github.com/re-ygh/UniApp",category:"product",visual:"uni"},
  {id:"minewear",name:"MineWear",type:"فروشگاه اینترنتی · محیط واقعی",desc:"پیاده‌سازی کامل فروشگاه پوشاک؛ کاتالوگ، تنوع محصولات، موجودی، سبد خرید، علاقه‌مندی، تخفیف، پرداخت و پنل مدیریت.",stack:["Next.js","React","Prisma","PostgreSQL","ZarinPal","TorobPay","Playwright","GitHub Actions"],url:"https://minewear.ir",repo:"https://github.com/re-ygh/mine-wear-src",category:"product",gallery:{src:"/projects/minewear-gallery.webp",count:6}},
  {id:"amazon",name:"Amazon Shopping Project",type:"فروشگاه اینترنتی · JavaScript",desc:"تجربه خرید الهام‌گرفته از آمازون با نمایش پویای محصولات، جست‌وجو و فیلتر، سبد خرید، به‌روزرسانی تعداد، تسویه‌حساب، تاریخچه سفارش و رهگیری ارسال؛ همراه با تست‌های Jasmine.",stack:["JavaScript","HTML5 / CSS3","Fetch / XHR","JSON","Jasmine"],repo:"https://github.com/re-ygh/javascript-amazon-project",category:"product",visual:"amazon"},
  {id:"movieapp",name:"Movie App",type:"فرانت‌اند · اپلیکیشن React",desc:"اپلیکیشن کشف فیلم برای مرور آثار محبوب و جست‌وجوی فیلم‌ها، با ثبت آمار جست‌وجو در Appwrite و رابط کامپوننت‌محور React.",stack:["React","Vite","Tailwind CSS","Appwrite","JavaScript","ESLint"],repo:"https://github.com/re-ygh/Movie-App-withREACT",category:"frontend",visual:"movieapp"},
  {id:"mobyar",name:"موبیار",type:"پروژه تیمی · فول‌استک",desc:"سامانه یکپارچه مدیریت فروشگاه موبایل و مرکز تعمیرات شامل فروش، سفارش، موجودی و گردش‌کار تعمیرات.",stack:["Python","FastAPI","React","PostgreSQL","SQLAlchemy","Docker"],repo:"https://github.com/re-ygh/mobyar",category:"product"}
],
  academicItems:[
  {id:"rl",name:"زمان‌بندی گردش‌کار با یادگیری تقویتی",type:"پژوهش · یادگیری تقویتی",desc:"پژوهش در زمینه زمان‌بندی گردش‌کار با یادگیری تقویتی و بهینه‌سازی چندمعیاره زمان اتمام، انرژی، هزینه و دیرکرد.",stack:["Python","Reinforcement Learning","Optimization","Benchmarking"],repo:"https://github.com/re-ygh/rl-workflow-scheduling-challenge"},
  {id:"lowlight",name:"بهبود تصویر در نور کم",type:"بینایی ماشین · یادگیری عمیق",desc:"خط لوله پردازش تصویر با ترکیب روش‌های کلاسیک و مدل Residual U-Net؛ ارزیابی با PSNR، SSIM و MAE.",stack:["Python","PyTorch","OpenCV","NumPy","Residual U-Net"],repo:"https://github.com/re-ygh/low-light-image-enhancement"},
  {id:"alfs",name:"زمان‌بند ALFS",type:"برنامه‌نویسی سیستمی",desc:"پیاده‌سازی زمان‌بند منصفانه ماژولار به سبک CFS با مدیریت رویدادها، تخصیص وظایف و تبادل JSON از طریق Unix Domain Socket.",stack:["C++17","CMake","Unix Sockets","JSON","CTest"],repo:"https://github.com/re-ygh/Anushiravan_Level_Fair_Scheduler"},
  {id:"campus",name:"Smart Campus Platform",type:"پروژه تیمی · مایکروسرویس",desc:"پلتفرم دانشگاه هوشمند تیمی مبتنی بر معماری مایکروسرویس؛ مشارکت من در پیاده‌سازی API Gateway و سرویس احراز هویت بوده است.",stack:["Java 17","Spring Boot","React","RabbitMQ","Redis","PostgreSQL","Docker"],repo:"https://github.com/Shalasinc/Smart-Campus-Platform"},
  {id:"chess",name:"Chess Crusader",type:"جاوا · بازی دسکتاپ",desc:"بازی استراتژیک دونفره با قوانین اختصاصی، اندازه‌های مختلف صفحه و گفت‌وگوی درون‌بازی.",stack:["Java","Java Swing","OOP"],repo:"https://github.com/re-ygh/chess-crusader"},
  {id:"twitter",name:"کلاینت و سرور مشابه توییتر",type:"برنامه‌نویسی شبکه",desc:"اپلیکیشن شبکه اجتماعی دسکتاپ با ثبت‌نام، ورود، انتشار پست، تایم‌لاین، لایک، ذخیره و سرور مبتنی بر Java Socket.",stack:["Java","Java Swing","Java Sockets","PBKDF2"],repo:"https://github.com/re-ygh/twitter"},
  {id:"minesweeper",name:"Minesweeper",type:"C++ · بازی کنسولی",desc:"بازی مین‌روب خط فرمان با صفحه ۱۰×۱۰، مین‌های تصادفی، نمایش تعداد مین‌های مجاور و امکان علامت‌گذاری یا باز کردن خانه‌ها.",stack:["C++","Console UI","2D Arrays","Randomized Logic"],repo:"https://github.com/re-ygh/minesweeper"},
  {id:"treasure-hunt",name:"TreasureHunt",type:"Java · بازی نوبتی شبکه‌ای",desc:"بازی نوبتی دونفره روی صفحه ۱۰×۱۰ با گنج، درگاه‌ها، تله‌ها، دیوارهای تخریب‌پذیر، توانایی‌های بازیکن و امکان ذخیره و بارگذاری بازی.",stack:["Java","OOP","2D Grid","File I/O"],repo:"https://github.com/re-ygh/TreasureHunt"},
  {id:"youtube-ui",name:"YouTube UI Recreation",type:"فرانت‌اند · HTML و CSS",desc:"بازسازی رابط کاربری YouTube با HTML و CSS شامل هدر، نوار کناری و چیدمان مرور ویدئوها.",stack:["HTML5","CSS3","Flexbox","CSS Grid"],repo:"https://github.com/re-ygh/youtube"},
  {id:"connect-four",name:"Connect Four Against AI",type:"Java · هوش مصنوعی بازی",desc:"بازی Connect Four با رابط گرافیکی Java Swing و حالت‌های انسان در برابر هوش مصنوعی و هوش مصنوعی در برابر هوش مصنوعی؛ با تصمیم‌گیری مبتنی بر Minimax.",stack:["Java","Java Swing","Minimax","Game AI"],repo:"https://github.com/re-ygh/ConnectFour-Against-AI"},
  {id:"intelligent-transport",name:"Intelligent Transportation System",type:"Java · نمایش گراف و مسیریابی",desc:"اپلیکیشن دسکتاپ سامانه حمل‌ونقل دانشگاهی با نمایش گراف تعاملی، بررسی دسترسی، درخت پوشای کمینه، مسیریابی TSP و مدیریت رزروها.",stack:["Java","Java Swing","Graph Algorithms","MST","TSP"],repo:"https://github.com/re-ygh/IntelegentTransprtationSystem"},
  {id:"bank-account",name:"Bank Account Management",type:"Java · برنامه کنسولی",desc:"برنامه کنسولی مدیریت حساب بانکی برای ایجاد حساب، ورود، مدیریت اطلاعات و موجودی و ثبت رویدادهای ورود و خروج.",stack:["Java","OOP","Gson","File I/O"],repo:"https://github.com/re-ygh/BankAccountManagement"},
  {id:"event-management",name:"Event Management",type:"Java · ساختمان داده",desc:"سامانه کنسولی مدیریت رویدادها و شرکت‌کنندگان؛ با استفاده از Heap آرایه‌ای برای مرتب‌سازی رویدادها و ساختار Hash Table برای مدیریت شرکت‌کنندگان.",stack:["Java","Data Structures","Heap","Hash Table"],repo:"https://github.com/re-ygh/event-management"}
],skills:"۰۴ / جعبه‌ابزار",skillsTitle:"ابزارهای",skillsAccent:"کار من.",skillsSub:"مجموعه‌ای کاربردی که با توسعه محصول و حل مسائل واقعی شکل گرفته است.",groups:[
  ["فرانت‌اند","JavaScript (ES6+)","TypeScript","React","Next.js","HTML5 / CSS3","Tailwind CSS","طراحی واکنش‌گرا و RTL"],
  ["بک‌اند و API","Node.js","Next.js Server/API","Python","FastAPI","REST APIs","Prisma ORM","Zod / OpenAPI / JWT"],
  ["داده و معماری","PostgreSQL","SQL","طراحی پایگاه داده","Redis","RabbitMQ","طراحی سیستم","Database Migrations"],
  ["کیفیت و انتشار","Vitest","Playwright","pytest","CTest","Git / GitHub","GitHub Actions","Docker / Linux / Vercel"],
  ["هوش مصنوعی و بینایی ماشین","PyTorch","OpenCV","پردازش تصویر","Residual U-Net","یادگیری ماشین"],
  ["سیستم‌ها و زبان‌ها","Java","Spring Boot","C++17","CMake","Java Sockets","Unix Domain Sockets"]
 ],education:"۰۵ / تحصیلات",educationTitle:"یادگیری،",educationAccent:"مسیر همیشگی.",degree:"کارشناسی مهندسی کامپیوتر",university:"دانشگاه گیلان",period:"۱۴۰۱ — ۱۴۰۶",languageTitle:"زبان‌ها",persian:"فارسی — زبان مادری",english:"انگلیسی — مسلط",certs:"گواهی‌ها و دوره‌ها",certText:"گواهی‌های منتخب دوره‌های تخصصی و فعالیت‌های آموزشی از مکتب‌خونه، LinkedIn Learning و دانشگاه گیلان.",certificatesTitle:"مدارک و گواهی‌های من",certificatesIntro:"مجموعه‌ای از دوره‌های تخصصی گذرانده‌شده و گواهی‌های مشارکت آموزشی.",certificates:[
  {id:"network-plus",name:"اصول شبکه (Network+)",issuer:"مکتب‌خونه",detail:"دوره ۲۰ ساعته · پایان در ۱۴۰۵/۰۱/۰۲",image:0},
  {id:"intro-network",name:"درک مقدماتی شبکه",issuer:"مکتب‌خونه",detail:"دوره ۴ ساعته · پایان در ۱۴۰۵/۰۱/۰۳",image:1},
  {id:"devops",name:"DevOps and Modern Infrastructure",issuer:"دانشگاه گیلان · گروه مهندسی کامپیوتر",detail:"گواهی حضور در سمینار · ۶ اردیبهشت ۱۴۰۴ · شناسه 13008",image:2},
  {id:"ai-foundations",name:"Artificial Intelligence Foundations: Machine Learning",issuer:"LinkedIn Learning",detail:"اتمام در ۱۴ خرداد ۱۴۰۴ · مدت ۱ ساعت و ۵۰ دقیقه",image:3},
  {id:"react-js",name:"فریم‌ورک React JS",issuer:"مکتب‌خونه",detail:"دوره ۷ ساعته · پایان در ۱۴۰۴/۰۵/۲۹",image:4}
],contactLabel:"۰۶ / ارتباط با من",contactTitle:"ایده‌ای در ذهن داری؟",contactAccent:"با هم واقعی‌اش کنیم.",contactText:"برای فرصت‌های ریموت، همکاری‌های جذاب و گفت‌وگو درباره ساخت محصولات خوب آماده‌ام.",email:"ارسال ایمیل",footer:"با کنجکاوی ساخته شده؛ با دقت مهندسی شده.",resume:"دریافت رزومه",language:"English"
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
  const els=document.querySelectorAll(".reveal");
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("shown");io.unobserve(e.target)}}),{threshold:.1});
  els.forEach(e=>io.observe(e));return()=>io.disconnect();
 },[lang]);
 useEffect(()=>{
  const onMove=(e:MouseEvent)=>{document.documentElement.style.setProperty("--mx",e.clientX+"px");document.documentElement.style.setProperty("--my",e.clientY+"px")};
  window.addEventListener("mousemove",onMove);return()=>window.removeEventListener("mousemove",onMove);
 },[]);
  useEffect(()=>{
  if(!window.matchMedia("(pointer: fine)").matches||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const root=document.querySelector<HTMLElement>(".site");
  if(!root)return;
  const selector='button:not(.rope-handle), a.btn, .nav-links a, .project-links a, .project-links button, .scroll-hint, .skill-card, .skill-card label, .project-info .tags span, .modal .tags span, .hero-art .glass-sphere, .hero-art .floating-chip';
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
   <div className="nav-actions"><button className="lang-btn" onClick={()=>setLang(rtl?"en":"fa")}>{t.language}</button><button className="icon-btn mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X size={17}/>:<Menu size={17}/>}</button></div>
      <div className={"rope-control"+(ropeDragging?" dragging":"")} aria-label="Theme switch rope">
   <svg className="rope-svg" viewBox="0 0 100 270" aria-hidden="true">
    <defs><linearGradient id="rope-metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#76634d"/><stop offset=".48" stopColor="#f4d9a8"/><stop offset="1" stopColor="#9b7950"/></linearGradient></defs>
    <path d={"M50 3 C50 25 "+(50+ropeOffset*.06)+" 45 "+(50+ropeOffset*.18)+" 65 C"+(50+ropeOffset*.32)+" "+(78+ropePull*.2)+" "+(50+ropeOffset*.78)+" "+(92+ropePull*.72)+" "+(50+ropeOffset)+" "+(105+ropePull)} fill="none" stroke="rgba(0,0,0,.42)" strokeWidth="5" strokeLinecap="round"/>
    <path d={"M50 3 C50 25 "+(50+ropeOffset*.06)+" 45 "+(50+ropeOffset*.18)+" 65 C"+(50+ropeOffset*.32)+" "+(78+ropePull*.2)+" "+(50+ropeOffset*.78)+" "+(92+ropePull*.72)+" "+(50+ropeOffset)+" "+(105+ropePull)} fill="none" stroke="url(#rope-metal)" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="50" cy="3" r="4" fill="#b79b72" stroke="#f4d9a8" strokeWidth="1"/>
    <circle cx={50+ropeOffset} cy={105+ropePull} r="3.5" fill="#f5d7a6"/>
   </svg>
   <button className="rope-handle" style={{top:(105+ropePull)+"px",left:"calc(50% + "+ropeOffset+"px)"}} onPointerDown={onRopePointerDown} onPointerMove={onRopePointerMove} onPointerUp={finishRopeDrag} onPointerCancel={finishRopeDrag} onClick={onRopeClick} aria-label={theme==="dark"?"Pull down to switch to light mode":"Pull down to switch to dark mode"} title={theme==="dark"?"Pull for Light Mode":"Pull for Dark Mode"}>
    <span className="rope-handle-core" key={theme}>{theme==="dark"?<Sun size={15} strokeWidth={1.8}/>:<Moon size={15} strokeWidth={1.8}/>}</span>
   </button>
   <span className="rope-label">{theme==="dark"?"PULL FOR LIGHT":"PULL FOR DARK"}</span>
  </div>
  </header>
  <main id="home">
   <section className="hero wrap">
    <div className="hero-copy">
     <div className="eyebrow"><span className="pulse"/> {t.available}</div>
     <h1>{t.titleA}<br/>{t.titleB} <span className="gradient">{t.titleC}</span></h1>
     <p className="lead">{t.intro}</p>
     <div className="hero-buttons"><a className="btn primary" href="#projects">{t.work}<ArrowUpRight size={16}/></a><a className="btn secondary" href="#contact">{t.contact}<ArrowUpRight size={16}/></a></div>
     <div className="hero-stats"><div><b>{t.focus}</b><span>{t.focusSub}</span></div><div><b>{t.build}</b><span>{t.buildSub}</span></div><div><b>{t.remote}</b><span>{t.remoteSub}</span></div></div>
     <a className="scroll-hint" href="#about"><span/>{t.scroll}<ArrowDown size={13}/></a>
    </div>
    <div className="hero-art" aria-label="Animated orbital planet with rotating horizontal rings">
     <div className="orbit orbit-one"><span className="orbit-satellite"/></div>
     <div className="orbit orbit-two"><span className="orbit-satellite"/></div>
     <div className="glass-sphere">
      <canvas className="planet-city-lights" aria-hidden="true"/>
      <div className="sphere-shine"/>
     </div>
     <div className="floating-chip chip-one glass"><Sparkles size={15}/><div><b>Creative Engineering</b><small>Ideas → Experiences</small></div></div>
     <div className="floating-chip chip-two glass"><Code2 size={15}/><div><b>Build · Ship · Iterate</b><small>Always improving</small></div></div>
     <div className="floating-chip chip-three glass"><Layers3 size={15}/><div><b>Full-stack</b><small>Web · Product</small></div></div>
     <div className="art-caption">DESIGN × ENGINEERING × PRODUCT</div>
    </div>
   </section>
   <div className="ticker"><div>{[...t.ticker,...t.ticker].map((x,i)=><span key={i}>{x}<i>✳</i></span>)}</div></div>
   <section className="section wrap reveal" id="about"><div className="section-heading"><div><small>{t.aboutLabel}</small><h2>{t.aboutTitle}<br/><em>{t.aboutAccent}</em></h2></div><p>{t.aboutSub}</p></div><div className="about-grid"><p className="body-copy">{t.aboutText}</p><div className="stats-grid">{[t.stat1,t.stat2,t.stat3,t.stat4].map((x,i)=><div className="stat-card glass" key={x}><strong>{["0 → 1","∞","Full","Global"][i]}</strong><span>{x}</span></div>)}</div></div></section>
   <section className="section wrap reveal" id="experience"><div className="section-heading"><div><small>{t.experience}</small><h2>{t.experienceTitle}<br/><em>{t.experienceAccent}</em></h2></div><p>{t.experienceSub}</p></div><div className="experience-grid">{t.jobs.map((j,i)=><article className={"experience-card glass"+(j[2]==="SafariiStore"?" experience-card-minor":"")} key={j[2]+"-"+j[1]+"-"+i}><div className="job-index">0{i+1}</div><div className="job-content"><small>{j[0]}</small><h3>{j[1]}</h3><b>{j[2]}</b><p>{j[3]}</p></div><ArrowUpRight className="job-arrow" size={17}/></article>)}</div></section>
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
        <div className="window-bar"><i/><i/><i/><span>{p.name}</span><small>{gallery?String(galleryState.index+1).padStart(2,"0")+" / "+String(gallery.count).padStart(2,"0"):"PREVIEW"}</small></div>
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
     <article className="education-card glass"><GraduationCap size={22}/><small>{t.degree}</small><h3>{t.university}</h3><span>{t.period}</span></article>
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
  {selectedProject&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="modal glass" dir={rtl?"rtl":"ltr"} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}><X size={18}/></button><small>PROJECT / CASE STUDY</small><h2>{selectedProject.name}</h2><p>{selectedProject.desc}</p><div className="tags">{selectedProject.stack.map(s=><span key={s}>{s}</span>)}</div><div className="modal-links">{selectedProjectLiveUrl&&<a className="btn primary" href={selectedProjectLiveUrl} target="_blank" rel="noreferrer">{t.live}<ArrowUpRight size={14}/></a>}<a className="btn secondary" href={selectedProject.repo} target="_blank" rel="noreferrer">{t.github}<Github size={14}/></a></div></div></div>}
  {selectedCertificate&&<div className="modal-backdrop certificate-backdrop" onClick={()=>setSelectedCertificateIndex(null)}><div className="modal glass certificate-modal" dir={rtl?"rtl":"ltr"} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelectedCertificateIndex(null)} aria-label="Close"><X size={18}/></button><small>{rtl?"گواهی / مدرک":"CERTIFICATE"}</small><h2>{selectedCertificate.name}</h2><p>{selectedCertificate.issuer} · {selectedCertificate.detail}</p><div className={"certificate-image-large certificate-sprite cert-pos-"+selectedCertificate.image} role="img" aria-label={selectedCertificate.name}/></div></div>}
 </div>;
}
