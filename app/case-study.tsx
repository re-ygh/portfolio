const headings = {
  en: { problem: "The problem", role: "My role", approach: "Engineering decision", result: "Outcome" },
  fa: { problem: "مسئله از کجا شروع شد؟", role: "نقش من", approach: "راه‌حلی که انتخاب کردم", result: "نتیجه" },
};

type Story = Record<keyof typeof headings.en, string>;
type Study = Record<keyof typeof headings, Story>;

const studies = {
  uniapp: {
    en: {
      problem: "A student checking Monday’s classes needs the right semester and the right week. A course that meets every other week makes a static timetable unreliable.",
      role: "I founded UniApp and built the Persian interface, the APIs and the PostgreSQL data model. I also handle testing and deployment.",
      approach: "I made the selected semester a shared part of the app. Courses and assignments belong to that semester, and the timetable uses the Persian calendar and odd or even teaching weeks.",
      result: "A student can switch terms, check the next class and mark coursework complete. Past terms remain available when a new one starts.",
    },
    fa: {
      problem: "«این هفته آزمایشگاه داریم یا هفتهٔ بعد؟» برای جواب دادن به همین سؤال ساده، باید هم برنامهٔ کلاس‌ها را می‌دیدم و هم می‌فهمیدم هفته زوج است یا فرد.",
      role: "یونی‌اپ را از ایده تا انتشار خودم پیش بردم. طراحی تجربهٔ دانشجو، پیاده‌سازی رابط فارسی، پایگاه داده و آزمون مسیرهای اصلی با من بود.",
      approach: "ترم را مبنای برنامه گذاشتم. وقتی دانشجو ترم را عوض می‌کند، درس‌ها و تکلیف‌های همان ترم را می‌بیند. برای کلاس‌های یک هفته در میان هم تقویم شمسی و زوج و فرد بودن هفته را در نظر گرفتم.",
      result: "حالا می‌شود برنامهٔ امروز را دید، تکلیف انجام‌شده را علامت زد و برای مرور درس‌ها و نمره‌های ترم قبل، دوباره به همان ترم برگشت.",
    },
  },
  minewear: {
    en: {
      problem: "A shopper can return from a payment gateway before the store has a definitive answer. A retry leaves the store with one order and several payment attempts to account for.",
      role: "I built the storefront, backend and database, integrated the payment gateways, and developed the inventory and order management tools.",
      approach: "I tracked each payment attempt separately from its order. The backend keeps the provider and verification state for each attempt, so an uncertain result can be checked again or flagged for review.",
      result: "The store supports both online payment through ZarinPal and installments through TorobPay. A later attempt preserves the earlier payment history for follow-up.",
    },
    fa: {
      problem: "فرض کن خریدار رنگ و سایز لباس را انتخاب کرده و به درگاه رفته، اما موقع برگشت ارتباط قطع شده. فروشگاه باید بتواند بعداً بفهمد سر پرداخت چه آمده، حتی اگر خریدار دوباره تلاش کند.",
      role: "در ماین‌ور از صفحهٔ محصول و موجودی تا ثبت سفارش، اتصال درگاه‌ها و ابزارهای پنل مدیریت را پیاده‌سازی کردم.",
      approach: "برای هر بار رفتن به درگاه، سابقه‌ای جدا از سفارش نگه داشتم. اگر پاسخ قطعی نرسد، همان پرداخت دوباره قابل بررسی است و در صورت نیاز برای پیگیری باقی می‌ماند.",
      result: "خریدار می‌تواند با زرین‌پال نقدی یا با ترب‌پی قسطی خرید کند. برای پیگیری یک سفارش هم سابقهٔ تلاش‌های قبلی در دسترس می‌ماند.",
    },
  },
  lifehq: {
    en: {
      problem: "Planning a study week means dividing a fixed number of hours across subjects. Following up on a job application means finding the next step. A single to-do list made both decisions harder to see.",
      role: "I designed and built Life HQ for my own use with AI assistance in MagicPath. I organized five workspaces around a shared right-to-left navigation bar.",
      approach: "I gave each workspace a view suited to the decision at hand. A chart shows how I split my study hours, filters surface applications by status, and a Persian calendar counts down to upcoming occasions. The dashboard saves data in the browser and lets me export a backup.",
      result: "I can switch from balancing exam prep with university work to checking which applications need a reply. My investments, game library and personal dates are a click away without crowding the study plan.",
    },
    fa: {
      problem: "نزدیک امتحان‌های دانشگاه، باید برای کنکور ارشد هم وقت می‌گذاشتم. می‌خواستم یک‌جا ببینم این هفته چقدر زمان دارم و سهم هر درس از آن چقدر است. برای پیگیری کار هم باید می‌دانستم کدام درخواست‌ها هنوز بی‌پاسخ مانده‌اند.",
      role: "این داشبورد را برای کارهای روزمره‌ام در مجیک‌پث و با کمک هوش مصنوعی ساختم. رابط فارسی و راست‌به‌چپ آن را طوری طراحی کردم که هر پنج بخش از یک نوار مشترک در دسترس باشند.",
      approach: "برای درس‌ها نمودار تقسیم ساعت‌های هفته را گذاشتم و برای فرصت‌های شغلی، امکان جست‌وجو و فیلتر بر اساس وضعیت درخواست را. تاریخ مناسبت‌ها را شمسی نمایش دادم. داده‌ها در مرورگر می‌مانند و می‌توانم از آن‌ها نسخهٔ پشتیبان بگیرم.",
      result: "حالا با تغییر مرحلهٔ برنامه، سهم دانشگاه و کنکور را کنار هم می‌بینم. از همان صفحهٔ اصلی هم به درخواست‌های شغلی، سبد سرمایه‌گذاری، فهرست بازی‌ها و مناسبت‌های پیش رو دسترسی دارم.",
    },
  },
  amazon: {
    en: {
      problem: "The same product can appear in several orders with different delivery choices. A tracking page that only knows the product cannot tell which shipment to show.",
      role: "I built the shopping flow in vanilla JavaScript, from fetching and filtering products to updating the cart and displaying previous orders.",
      approach: "I split rendering by page and kept the cart in local storage. The tracking link carries both the order ID and the product ID so the page can look up the delivery option for that particular item.",
      result: "In the local demo I could add products, review the total, open the order history and follow an individual item through to its tracking page.",
    },
    fa: {
      problem: "اگر یک کالا را دو بار و با دو تاریخ تحویل مختلف بخریم، صفحهٔ رهگیری از کجا بفهمد کدام خرید را نشان بدهد؟",
      role: "مسیر خرید را با جاوااسکریپت خالص ساختم و برای بخش‌هایی مثل سبد خرید با Jasmine تست نوشتم.",
      approach: "اطلاعات سبد را در مرورگر نگه داشتم تا با عوض شدن صفحه از دست نرود. برای رهگیری هم شناسهٔ سفارش و کالا را با هم در لینک گذاشتم تا زمان تحویل از روی همان خرید خوانده شود.",
      result: "در اجرای محلی از انتخاب چند کالا تا مرور هزینه‌ها پیش رفتم و از تاریخچهٔ سفارش‌ها، وضعیت یک قلم مشخص را باز کردم.",
    },
  },
  movieapp: {
    en: {
      problem: "A search box can send a request for every partial title. That is a lot of work to show results the reader has already typed past.",
      role: "I built the React search experience and connected the movie catalog to TMDB and the search counter to Appwrite.",
      approach: "I used a one-second debounce before searching. An empty query opens discovery, while a title switches to search. Page controls use the result count and the API’s 500-page limit.",
      result: "The same card layout works for discovery and title searches. Searching for a series brings related films together with their posters, ratings and release years.",
    },
    fa: {
      problem: "کسی که دارد اسم یک فیلم را تایپ می‌کند معمولاً هنوز دنبال نتیجهٔ دو حرف اولش نیست. می‌خواستم جست‌وجو خودکار باشد و با هر کلید یک درخواست تازه نفرستد.",
      role: "رابط جست‌وجو و کارت‌های فیلم را با React ساختم، اطلاعات فیلم‌ها را از TMDB گرفتم و شمارش جست‌وجوها را به Appwrite متصل کردم.",
      approach: "بعد از آخرین کلید یک ثانیه مکث گذاشتم. تا وقتی کادر خالی است فیلم‌های محبوب نمایش داده می‌شوند. با نوشتن نام، همان فهرست به نتایج جست‌وجو تبدیل می‌شود.",
      result: "مثلاً با جست‌وجوی «هری پاتر» می‌شود پوستر قسمت‌های مختلف، سال انتشار و امتیازشان را کنار هم دید.",
    },
  },
  mobyar: {
    en: {
      problem: "A phone shop can change a service price while a repair is still open. The recorded price on an existing repair has to survive changes to the catalog.",
      role: "I worked on Mobyar as part of a database course team. We built a React and FastAPI application for a single store and its repair desk.",
      approach: "We stored the price on each repair and sale item. PostgreSQL triggers preserve the repair price and check stock when a draft sale becomes final.",
      result: "The local prototype separates draft sales from inventory deductions. Staff can review repair requests, check low stock and see daily sales from one dashboard.",
    },
    fa: {
      problem: "فروشگاه امروز گوشی را برای تعمیر تحویل گرفته و فردا تعرفهٔ تعمیر عوض شده. برای تسویه با مشتری باید معلوم باشد موقع پذیرش چه قیمتی ثبت شده بود.",
      role: "موبیار را در قالب پروژهٔ گروهی درس پایگاه داده ساختیم. مسئلهٔ مشترکمان هماهنگ کردن فروشگاه و بخش تعمیرات در یک سامانه بود.",
      approach: "قیمت خدمت را همان لحظه در سفارش تعمیر ثبت کردیم. برای فروش هم کسر موجودی را به نهایی شدن فاکتور وصل کردیم تا ویرایش پیش‌نویس، تعداد واقعی کالاها را تغییر ندهد.",
      result: "در نسخهٔ آزمایشی می‌شود فاکتور ساخت، وضعیت تعمیر را دید و از داشبورد فهمید کدام کالاها رو به اتمام‌اند.",
    },
  },
  rl: {
    en: {
      problem: "Finishing a workflow early can still leave individual tasks late or consume more energy. I needed a way to inspect all four objectives together.",
      role: "I built and evaluated scheduling experiments for a distributed computing research challenge.",
      approach: "At each decision the scheduler pairs a ready task with an idle machine. I recorded makespan, energy, cost and total tardiness, and checked the schedules for validity.",
      result: "The combined evaluation of experiments 48 and 49 produced 45 valid schedules across 33 graphs. I selected methods by group after inspecting the results, so this is an exploratory comparison.",
    },
    fa: {
      problem: "ممکن است کل گردش کار زود تمام شود ولی چند کار مهم از موعدشان گذشته باشند. پس برای مقایسهٔ دو زمان‌بند چه چیزهایی را باید اندازه گرفت؟",
      role: "برای چالش پژوهشی درس رایانش توزیع‌شده، آزمایش‌های زمان‌بندی را طراحی و خروجی‌ها را ارزیابی کردم.",
      approach: "در هر رویداد، یک کار آماده به یک ماشین آزاد سپرده می‌شود. کنار زمان پایان، انرژی، هزینه و مجموع دیرکرد را هم ثبت کردم.",
      result: "در ترکیب آزمایش‌های ۴۸ و ۴۹، هر ۴۵ زمان‌بندی روی ۳۳ گراف معتبر بود. روش هر گروه را بعد از دیدن نتایج انتخاب کردم و برای همین این مقایسه جنبهٔ اکتشافی دارد.",
    },
  },
  lowlight: {
    en: {
      problem: "A brighter photo can lose texture or shift colors. I wanted to compare enhancement methods against the same reference image.",
      role: "I put together a reproducible pipeline for training, running and evaluating low-light enhancement methods.",
      approach: "I paired dark and bright images and compared a residual U-Net with classical methods including gamma correction and CLAHE. The evaluation uses PSNR, SSIM and MAE.",
      result: "The scripts can process a single image or a directory, save the outputs and score paired results against their references.",
    },
    fa: {
      problem: "وقتی سایه‌های عکس را روشن می‌کنیم، ممکن است بافت یا رنگ بخشی از تصویر عوض شود. دنبال راهی بودم که این تفاوت را بشود سنجید.",
      role: "مراحل آماده‌سازی عکس، آموزش مدل و ارزیابی خروجی را در یک پروژهٔ قابل تکرار کنار هم گذاشتم.",
      approach: "روی عکس‌های جفت‌شدهٔ تاریک و روشن، روش‌هایی مثل اصلاح گاما و CLAHE را کنار مدل Residual U-Net قرار دادم.",
      result: "برای هر عکسِ دارای مرجع، هم خروجی تصویری در دسترس است و هم سه معیار PSNR، SSIM و MAE برای مقایسهٔ عددی.",
    },
  },
  alfs: {
    en: {
      problem: "A scheduling simulator needs an assignment for each virtual time step, even as tasks arrive and their priorities differ.",
      role: "I implemented the C++ scheduler and its socket interface for the ALFS project.",
      approach: "I separated JSON event handling from task allocation. CPU count and time quantum are runtime inputs, and the scheduler communicates over a Unix domain socket.",
      result: "A tester can send a sequence of task events and read a SchedulerTick for each virtual timestamp. The same executable supports different CPU counts.",
    },
    fa: {
      problem: "با ورود یک کار تازه، زمان‌بند باید تعیین کند در این لحظه هر پردازنده سراغ کدام کار برود. برای آزمون هم باید بتوان همین تصمیم‌ها را به ترتیب دید.",
      role: "زمان‌بند ALFS و ارتباط آن با شبیه‌ساز را با سی‌پلاس‌پلاس پیاده کردم.",
      approach: "خواندن پیام‌های JSON از سوکت یونیکس را از تصمیم تخصیص کار جدا کردم. تعداد پردازنده‌ها و طول برش زمانی هم موقع اجرا مشخص می‌شوند.",
      result: "به ازای هر زمان مجازی یک خروجی SchedulerTick تولید می‌شود و می‌توان تخصیص کارها را گام‌به‌گام دنبال کرد.",
    },
  },
  campus: {
    en: {
      problem: "Booking, exams and marketplace services needed a common entry point with consistent handling of sign-in.",
      role: "On the Smart Campus team, I contributed to the API Gateway and Authentication Service.",
      approach: "We separated identity handling from routing. The gateway maps incoming paths to services and checks JWTs on protected routes.",
      result: "The coursework prototype gives the web client one gateway for multiple services and a dedicated sign-in flow. My contribution focused on those shared boundaries.",
    },
    fa: {
      problem: "در سامانهٔ دانشگاه، دانشجو یک بار وارد حسابش می‌شود و بعد سراغ رزرو یا آزمون می‌رود. پشت این تجربه چند سرویس جدا قرار دارند.",
      role: "در تیم Smart Campus روی درگاه API و سرویس احراز هویت کار کردم.",
      approach: "مسئولیت ورود را به سرویس احراز هویت سپردیم. درخواست‌ها از درگاه عبور می‌کنند و برای مسیرهای محافظت‌شده اعتبار توکن بررسی می‌شود.",
      result: "در نمونهٔ دانشگاهی، رابط وب برای رسیدن به سرویس‌های مختلف یک نقطهٔ ورود مشترک دارد.",
    },
  },
  chess: {
    en: {
      problem: "Two players need to agree on whose turn it is, especially when a move is rejected or the board width changes.",
      role: "I worked on a two-player Java Swing strategy game with custom movement rules and in-game chat.",
      approach: "The host chooses a four- or eight-column board. The players exchange moves between two processes, and an invalid move leaves the turn with the same player.",
      result: "Local tests with two game windows covered both board widths, moves in both directions and turn handling after a rejected move.",
    },
    fa: {
      problem: "اگر بازیکن حرکت اشتباهی انجام بدهد، نباید نوبتش در پنجرهٔ حریف عوض شود. این هماهنگی بخش مهم بازی دونفره بود.",
      role: "روی بازی استراتژی دونفره‌ای با قوانین حرکت اختصاصی و گفت‌وگوی داخل بازی کار کردم.",
      approach: "میزبان عرض صفحه را انتخاب می‌کند. حرکت بین دو اجرای برنامه ردوبدل می‌شود و تنها حرکت معتبر نوبت را تغییر می‌دهد.",
      result: "با دو پنجره روی یک سیستم، صفحه‌های چهار و هشت‌ستونه، جابه‌جایی نوبت و رد حرکت نامعتبر را بررسی کردم.",
    },
  },
  twitter: {
    en: {
      problem: "A timeline needs to distinguish what an account may read from what that account has liked or saved.",
      role: "I worked on a local Java client and server for a social networking coursework project.",
      approach: "The Swing client exchanges requests with a socket server. The server persists account data locally, with salted PBKDF2 hashes for passwords.",
      result: "Test accounts can sign in, publish posts, browse a timeline and revisit saved posts in the desktop client.",
    },
    fa: {
      problem: "اگر کاربر یک پست را ذخیره کند و برنامه را ببندد، دفعهٔ بعد باید بتواند آن را در حساب خودش پیدا کند.",
      role: "برای پروژهٔ شبکه، روی کلاینت دسکتاپ و سرور محلی جاوا کار کردم.",
      approach: "رابط Swing درخواست‌ها را از طریق سوکت به سرور می‌فرستد. سرور مسئول نگهداری دادهٔ حساب‌هاست و رمز را به شکل هش‌شده ذخیره می‌کند.",
      result: "با حساب آزمایشی می‌شود وارد شد، پست نوشت، نوشته‌های دیگران را در فهرست دید و به پست‌های ذخیره‌شده برگشت.",
    },
  },
  minesweeper: {
    en: {
      problem: "A player needs to mark a suspected cell without revealing its contents or changing the underlying board.",
      role: "I implemented a terminal puzzle in C++ using two-dimensional arrays.",
      approach: "I kept the player-facing grid separate from the hidden layout. A flag changes the visible cell, and revealing a flagged cell first requires removing its flag.",
      result: "Each round starts with a randomized 10×10 layout. Players can use neighboring counts to decide which cell to open next.",
    },
    fa: {
      problem: "وقتی بازیکن روی خانه‌ای پرچم می‌گذارد، بعد از برداشتن آن باید وضعیت اصلی خانه حفظ شده باشد.",
      role: "این بازی متنی را برای تمرین آرایه‌های دوبعدی در سی‌پلاس‌پلاس نوشتم.",
      approach: "صفحه‌ای که بازیکن می‌بیند را جدا از چیدمان پنهان نگه داشتم. تا وقتی پرچم روی خانه است، نمی‌شود آن را باز کرد.",
      result: "در هر دور، چیدمان تازه‌ای روی جدول ۱۰ در ۱۰ ساخته می‌شود و بازیکن از عدد خانه‌های اطراف برای انتخاب حرکت بعدی کمک می‌گیرد.",
    },
  },
  "treasure-hunt": {
    en: {
      problem: "Resuming a two-player match requires more than restoring the map. The players and the current turn have to match it.",
      role: "I built a turn-based grid adventure in Java with distinct tile types and player abilities.",
      approach: "I modeled the board and players separately, saved the turn alongside player state and recorded actions in a game log.",
      result: "From the menu, players can resume the previous game or inspect its action log to see how the board reached that state.",
    },
    fa: {
      problem: "اگر بازی را وسط راه ببندیم، موقع برگشت نوبت کیست و هر بازیکن کجای نقشه ایستاده؟",
      role: "یک بازی نوبتی دونفره با جاوا ساختم که روی نقشهٔ آن گنج، مانع و دروازهٔ جابه‌جایی وجود دارد.",
      approach: "برای خانه‌های نقشه و بازیکن‌ها مدل‌های جدا ساختم. نوبت را همراه وضعیت بازیکن‌ها ذخیره کردم و شرح حرکت‌ها را هم در گزارش بازی نگه داشتم.",
      result: "از منوی اصلی می‌شود بازی قبلی را ادامه داد یا اول گزارش حرکت‌های آن را خواند.",
    },
  },
  "youtube-ui": {
    en: {
      problem: "Changing the number of video columns should preserve the alignment of each thumbnail, channel avatar and title.",
      role: "I recreated the browsing layout as an HTML and CSS exercise.",
      approach: "I used one grid for the video feed and a smaller grid inside each card. Media queries switch the feed at 750 and 1000 pixels.",
      result: "The same markup supports two, three and four columns while the avatar and title stay aligned beneath each thumbnail.",
    },
    fa: {
      problem: "با کوچک شدن عرض مرورگر، کارت‌ها باید دوباره کنار هم جا بگیرند و عکس کانال هم از عنوان ویدئو جدا نشود.",
      role: "برای تمرین HTML و CSS، چیدمان صفحهٔ مرور ویدئوها را بازسازی کردم.",
      approach: "داخل هر کارت یک ستون برای تصویر کانال و یک ستون برای مشخصات ویدئو گذاشتم. تعداد ستون‌های کل صفحه را جداگانه با مدیاکوئری تنظیم کردم.",
      result: "با تغییر عرض، فهرست بین دو، سه و چهار ستون جابه‌جا می‌شود. برای این تغییر به جاوااسکریپت نیازی نیست.",
    },
  },
  "connect-four": {
    en: {
      problem: "A move that looks promising now can leave the opponent a winning reply on the next turn.",
      role: "I implemented the computer player and a Swing board where people can play or watch a match.",
      approach: "I combined immediate tactical checks with a depth-limited minimax search. Alpha-beta pruning skips branches that cannot change the decision.",
      result: "The two modes make it possible to try a position against the computer or observe the decision process through a full AI-versus-AI match.",
    },
    fa: {
      problem: "گاهی بهترین حرکت این است که جلوی برد حریف در نوبت بعد را بگیریم. برای انتخاب ستون، دیدن وضعیت فعلی به‌تنهایی کافی نبود.",
      role: "بازیکن کامپیوتری و رابط گرافیکی بازی را با جاوا پیاده کردم.",
      approach: "بعد از بررسی حرکت‌های فوری، با Minimax چند نوبت جلوتر را بررسی کردم. هرس آلفا‌بتا شاخه‌هایی را که دیگر روی انتخاب اثر ندارند کنار می‌گذارد.",
      result: "می‌شود خودت مقابل کامپیوتر بازی کنی یا بازی دو بازیکن کامپیوتری را از ابتدا تا پایان ببینی.",
    },
  },
  "intelligent-transport": {
    en: {
      problem: "Connecting every campus stop and planning a trip through those stops are different questions, even when both use the same map.",
      role: "I worked on a Java desktop application for exploring campus transport as a graph.",
      approach: "I represented stops as vertices and routes as edges. Separate operations check reachability, build a minimum spanning tree and plan a visiting order.",
      result: "The interactive graph lets a user inspect connectivity and compare a network plan with a tour of the stops.",
    },
    fa: {
      problem: "برای وصل کردن همهٔ ایستگاه‌های دانشگاه چه مسیرهایی لازم است؟ اگر قرار باشد یک سرویس به همهٔ ایستگاه‌ها سر بزند، ترتیب مناسب چیست؟",
      role: "روی مدل‌سازی شبکهٔ حمل‌ونقل دانشگاه و نمایش تعاملی آن در محیط دسکتاپ کار کردم.",
      approach: "ایستگاه‌ها را رأس و مسیرها را یال گرفتم. برای اتصال شبکه از درخت پوشای کمینه و برای ترتیب بازدید از مدل فروشندهٔ دوره‌گرد استفاده کردم.",
      result: "روی یک نقشه می‌شود دسترسی بین ایستگاه‌ها، اتصال کل شبکه و ترتیب سفر را جداگانه بررسی کرد.",
    },
  },
  "bank-account": {
    en: {
      problem: "A console program needs to remember account balances between runs while keeping sign-in activity tied to the correct user.",
      role: "I built a Java coursework application for practicing object modeling and file persistence.",
      approach: "I kept account records and login events in separate classes. Gson handles account serialization, and the menu records when a user enters and leaves a session.",
      result: "A user can create an account, change the balance, sign out and load the saved records on another run.",
    },
    fa: {
      problem: "بعد از خروج از برنامه، چطور موجودی حساب و سابقهٔ ورود کاربر را برای اجرای بعد نگه داریم؟",
      role: "برای تمرین شیءگرایی و کار با فایل در جاوا، یک برنامهٔ کنسولی مدیریت حساب نوشتم.",
      approach: "اطلاعات حساب و رویدادهای ورود و خروج را در کلاس‌های جدا تعریف کردم. با Gson داده‌های حساب را ذخیره کردم تا ابتدای اجرای بعد دوباره خوانده شوند.",
      result: "کاربر می‌تواند حساب بسازد، موجودی را تغییر دهد و بعد از بستن و باز کردن برنامه به اطلاعات ذخیره‌شده برگردد.",
    },
  },
  "event-management": {
    en: {
      problem: "The next event by date is not always the most important event. Organizers also need to spot duplicate registrations.",
      role: "I implemented a Java console exercise comparing data structures for ordering events and finding participants.",
      approach: "An array-backed heap orders events by date or priority. A separate hash-table exercise uses participant records for lookup and duplicate-ID checks.",
      result: "The menu exposes creation order, date order and priority order, alongside registration and participant search.",
    },
    fa: {
      problem: "برگزارکننده گاهی نزدیک‌ترین رویداد را می‌خواهد و گاهی مهم‌ترین را. موقع ثبت‌نام هم باید شناسهٔ تکراری را تشخیص بدهد.",
      role: "این برنامه را برای درس ساختمان داده با جاوا نوشتم تا کاربرد دو ساختار متفاوت را در یک مسئله ببینم.",
      approach: "برای مرتب‌سازی رویدادها بر اساس تاریخ یا اولویت، هیپ را روی آرایه ساختم. در بخش جست‌وجوی شرکت‌کننده‌ها هم جدول هش را تمرین کردم.",
      result: "در منو می‌شود رویدادها را به ترتیب ثبت، تاریخ یا اولویت دید و شرکت‌کننده‌ها را با شناسه پیدا کرد.",
    },
  },
} satisfies Record<string, Study>;

export type StudyId = keyof typeof studies;

export default function CaseStudy({ id, lang }: { id: StudyId; lang: keyof typeof headings }) {
  const story = studies[id][lang];
  const labels = headings[lang];
  return (
    <div className="study-story">
      {(["problem", "role", "approach", "result"] as const).map(key => (
        <section key={key}>
          <h3>{labels[key]}</h3>
          <p>{story[key]}</p>
        </section>
      ))}
    </div>
  );
}
