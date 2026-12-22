(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ============ الترجمة: عربي / إنجليزي مع تعرّف ذكي ============ */
  var I18N = {
    ar: {
      "skip": "تخطَّ إلى المحتوى",
      "brand.sub": "استوديو SmartTeam",
      "brand.sub2": "استوديو ألعاب SmartTeam",
      "nav.games": "ألعابنا",
      "nav.featured": "قيد التطوير",
      "nav.studio": "الاستوديو",
      "nav.contact": "تواصل معنا",
      "hero.kicker": "استوديو ألعاب · جوال وكمبيوتر",
      "hero.title": "نصنع ألعابًا<br>يليق بها <span class=\"accent-word\">وقتك</span>",
      "hero.lead": "‏249X Games استوديو تابع لـ <a href=\"https://smart.sd\" target=\"_blank\" rel=\"noopener\">SmartTeam</a> يصمّم ألعابًا للجوال والكمبيوتر — من الألغاز الذهنية والشطرنج ودمج البازار إلى شوتر فضائي بأسلوب النيون.",
      "hero.cta1": "استكشف ألعابنا",
      "hero.cta2": "شاهد",
      "hero.stat1": "ألعاب منشورة على Google Play",
      "hero.stat2": "منصّتان: الجوال والكمبيوتر",
      "hero.stat3": "ألعاب قيد التطوير الآن",
      "hero.posterAlt": "Astro Blast: Neon Shooter — أيقونة اللعبة الرسمية",
      "poster.badge": "قيد التطوير",
      "poster.sub": "شوتر فضائي بأسلوب النيون",
      "g1": "ألعاب ذهنية", "g2": "شطرنج وألغاز", "g3": "شوتر فضائي",
      "g4": "ردود فعل وسرعة", "g5": "ألعاب جوال", "g6": "ألعاب كمبيوتر",
      "g7": "دمج وقصص",
      "featured.title": "المشروع القادم",
      "featured.sub": "ثلاثة ألعاب نعمل عليها الآن — وعلى رأسها <span class=\"latin\" dir=\"ltr\">Astro Blast: Neon Shooter</span> — شوتر فضائي سريع الإيقاع بأجواء النيون. شاهد أسلوب اللعب بنفسك:",
      "astro.badge": "قيد التطوير الآن",
      "astro.desc": "انفجر عبر أسراب النيون واصمد في الموجات: زعماء ملحميون، جولات يومية، ومركبة تقاتل في قلب حقل كويكبات مضيء. أول مشاريعنا الكبيرة القادمة إلى الجوال والكمبيوتر.",
      "astro.tag1": "نجاة الموجات", "astro.tag2": "زعماء ملحميون", "astro.tag3": "جولات يومية",
      "astro.watch": "افتح الفيديو على يوتيوب",
      "astro.watchLabel": "شاهد طريقة اللعب",
      "coming.badge": "قيد التطوير",
      "coming.title": "مشروع قادم",
      "coming.desc": "عنوان جديد نعمل عليه الآن خلف الكواليس — سنكشف عنه هنا فور اكتمال صورته النهائية.",
      "games.title": "ألعابنا المنشورة",
      "games.sub": "سبعة أعمال متاحة الآن على Google Play — حمّل ما يعجبك واستمتع.",
      "games.empty": "لا توجد أعمال في هذا التصنيف حاليًا.",
      "filter.all": "الكل",
      "filter.mind": "ألعاب ذهنية",
      "filter.chess": "شطرنج",
      "filter.reflex": "ردود فعل وسرعة",
      "filter.merge": "دمج وكاجوال",
      "cat.mathbrain": "تعليم · ألعاب ذهنية",
      "cat.xo": "أركيد · ألعاب لوحات",
      "cat.chess": "شطرنج",
      "cat.pulse": "ردود فعل · أركيد",
      "cat.bazaar": "دمج · كاجوال",
      "cat.colorpour": "ألعاب ذهنية · ألغاز",
      "game.mathbrain.title": "MathBrain: تمارين الرياضيات",
      "game.mathbrain.en": "MathBrain: Logic & IQ Puzzles",
      "game.mathbrain.desc": "ألعاب رياضيات للجميع — درّب عقلك وحلّ الألغاز وأتقِن الحساب الذهني، من جداول الضرب إلى تحديات المنطق والذكاء ووضع المبارزة بين لاعبين.",
      "game.xo.title": "XO DASH - تحدي الذكاء",
      "game.xo.en": "XO DASH - Glow XO Game",
      "game.xo.desc": "تيك تاك تو بتصميم متوهج حديث: تحدَّ ذكاءً اصطناعيًا ذكيًا أو العب مع صديق على الجهاز نفسه، بشبكات 3×3 و4×4 و5×5 وأوضاع لعب متعددة عبر الإنترنت.",
      "game.chesspuzzles.title": "الشطرنج: ألغاز وتكتيكات",
      "game.chesspuzzles.en": "Chess: Puzzles & Tactics",
      "game.chesspuzzles.desc": "أكثر من 1000 لغز وتحدي كش ماتك مستوحى من لحظات أساطير الشطرنج عبر التاريخ — درّب عقلك وارتقِ بمستواك من المبتدئ إلى المتقدم، دون اتصال بالإنترنت.",
      "game.chessmaster.title": "الشطرنج الكلاسيكي",
      "game.chessmaster.en": "Chess Master: Classic Board",
      "game.chessmaster.desc": "العب الشطرنج دون اتصال بالإنترنت: تحدَّ الكمبيوتر أو نافس صديقًا على الجهاز نفسه، بخريطة مستويات وثيمات رقعة متعددة وترتيب عالمي للمتصدرين.",
      "game.pulse.title": "- تحدي سرعة الاستجابة",
      "game.pulse.en": "PULSE - Tap Tap Tap Reflex",
      "game.pulse.desc": "لعبة ردود فعل وسرعة استجابة سريعة: اعثر على الهدف الأزرق واضغطه قبل نفاد الوقت، وتجنّب الأهداف الحمراء المضللة — في جولات قصيرة من 10 إلى 60 ثانية.",
      "game.bazaar.title": "حكايات البازار",
      "game.bazaar.en": "Bazaar Stories",
      "game.bazaar.desc": "لعبة دمج مريحة في بازار قديم: أنتج وادمج الفواكه والمخبوزات والزهور والبحريات والتوابل، وسلّم طلبات الزبائن، واربح النجوم لترميم المحلات وإعادة الحياة إلى السوق وحكاياته.",
      "game.colorpour.title": "Color Pour: سكب وفرز الألوان",
      "game.colorpour.en": "Color Pour: Water Sort Puzzle",
      "game.colorpour.desc": "لعبة فرز ماء مريحة: اسكب الطبقات الملوّنة بين أنابيب زجاجية ورتّب كل لون في مكانه المثالي، وانتبه لحد الفيض مرة واحدة في المرحلة، وأكمل 18 مرحلة عبر 6 فصول لتبني مجسّماتك قطعة قطعة — كوب وصاروخ وزهرة وقطة وتاج وكعكة.",
      "colorpour.watch": "شاهد الفيديو",
      "privacy": "سياسة الخصوصية",
      "studio.title": "من نحن؟",
      "studio.lead": "‏249X Games فريق تطوير ألعاب تابع لشركة <a href=\"https://smart.sd\" target=\"_blank\" rel=\"noopener\">SmartTeam</a>. نحوّل الأفكار الصغيرة الممتعة إلى ألعاب خفيفة وسريعة تصل إلى الشاشات عبر المتاجر.",
      "studio.card1t": "ألعاب جوال",
      "studio.card1d": "ألعاب أندرويد خفيفة وسريعة، مصممة لجلسات قصيرة ومتعة فورية في أي مكان.",
      "studio.card2t": "ألعاب كمبيوتر",
      "studio.card2d": "عناوين أكبر تُبنى للشاشات الكبيرة — وأولها مشروعنا القادم",
      "studio.card3t": "ألعاب ذهنية وألغاز",
      "studio.card3d": "تخصصنا الأول: ألعاب تدريب العقل والشطرنج والألغاز التي تليق بوقت اللاعب الذكي.",
      "process1t": "الفكرة واللعب",
      "process1d": "نبدأ من لحظة لعب واحدة واضحة: هل هي ممتعة خلال أول ثلاثين ثانية؟",
      "process2t": "التصميم والتطوير",
      "process2d": "شكل بصري مميز، وتجربة لعب سلسة، وأداء خفيف يعمل على معظم الأجهزة.",
      "process3t": "النشر والدعم",
      "process3d": "ننشر على Google Play، ونستمع للاعبين، ونطوّر ألعابنا باستمرار.",
      "cta.title": "عندك فكرة لعبة؟",
      "cta.desc": "نحن دائمًا بصدد تطوير العنوان التالي. للدعم الفني لأي لعبة منشورة، راسلنا على <a class=\"cta-mail\" href=\"mailto:info@smart.sd\" dir=\"ltr\">info@smart.sd</a> أو من صفحة التطبيق على Google Play — وللشراكات والأعمال، زر موقع SmartTeam.",
      "cta.btn": "زر SmartTeam",
      "footer.tagline": "ألعاب جوال وكمبيوتر من تصميم 249X Games — ذهنية، شطرنج، دمج، وسرعة استجابة، وأكشن في طريقه إليكم.",
      "footer.sections": "أقسام الموقع",
      "footer.play": "ألعابنا على Google Play",
      "footer.legal": "قانوني",
      "legal.math": "خصوصية MathBrain",
      "legal.xo": "خصوصية XO DASH",
      "legal.chess": "خصوصية Chess Master",
      "legal.pulse": "خصوصية PULSE",
      "legal.bazaar": "خصوصية حكايات البازار",
      "legal.bazaarTerms": "شروط حكايات البازار",
      "legal.colorpour": "خصوصية Color Pour",
      "legal.colorpourTerms": "شروط Color Pour",
      "legal.terms": "شروط XO DASH",
      "footer.rights": "©",
      "footer.rights2": "جميع الحقوق محفوظة لشركة SmartTeam.",
      "docTitle": "249X Games | استوديو ألعاب تابع لـ SmartTeam",
      "menu.open": "فتح القائمة",
      "menu.close": "إغلاق القائمة",
      "toggleLabel": "English"
    },
    en: {
      "skip": "Skip to content",
      "brand.sub": "A SmartTeam Studio",
      "brand.sub2": "A SmartTeam Game Studio",
      "nav.games": "Our Games",
      "nav.featured": "In Development",
      "nav.studio": "Studio",
      "nav.contact": "Contact",
      "hero.kicker": "Game Studio · Mobile & PC",
      "hero.title": "Games worth<br><span class=\"accent-word\">your time</span>",
      "hero.lead": "249X Games is a <a href=\"https://smart.sd\" target=\"_blank\" rel=\"noopener\">SmartTeam</a> studio crafting games for mobile and PC — from brain puzzles and chess to a cozy bazaar merge game and a neon space shooter.",
      "hero.cta1": "Explore our games",
      "hero.cta2": "Watch",
      "hero.stat1": "Games published on Google Play",
      "hero.stat2": "Platforms: mobile & PC",
      "hero.stat3": "Games in development now",
      "hero.posterAlt": "Astro Blast: Neon Shooter — official game icon",
      "poster.badge": "In Development",
      "poster.sub": "A neon space shooter",
      "g1": "Brain Games", "g2": "Chess & Puzzles", "g3": "Space Shooter",
      "g4": "Reflex & Speed", "g5": "Mobile Games", "g6": "PC Games",
      "g7": "Merge & Stories",
      "featured.title": "Coming Next",
      "featured.sub": "Three games are in development right now — led by <span class=\"latin\" dir=\"ltr\">Astro Blast: Neon Shooter</span>, a fast-paced neon space shooter. See the gameplay for yourself:",
      "astro.badge": "In Development Now",
      "astro.desc": "Blast the neon swarm and survive the waves: epic bosses, daily runs, and a starfighter battling through a glowing asteroid field. Our biggest upcoming release for mobile and PC.",
      "astro.tag1": "Wave Survival", "astro.tag2": "Epic Bosses", "astro.tag3": "Daily Runs",
      "astro.watch": "Open the video on YouTube",
      "astro.watchLabel": "Watch the gameplay",
      "coming.badge": "In Development",
      "coming.title": "Coming Soon",
      "coming.desc": "A new title we're cooking behind the scenes — we'll reveal it here as soon as its final look is ready.",
      "games.title": "Our Published Games",
      "games.sub": "Seven titles available now on Google Play — download your favorite and play.",
      "games.empty": "No titles in this category yet.",
      "filter.all": "All",
      "filter.mind": "Brain Games",
      "filter.chess": "Chess",
      "filter.reflex": "Reflex & Speed",
      "filter.merge": "Casual & Merge",
      "cat.mathbrain": "Education · Brain Games",
      "cat.xo": "Arcade · Board Games",
      "cat.chess": "Chess",
      "cat.pulse": "Reflex · Arcade",
      "cat.bazaar": "Merge · Casual",
      "cat.colorpour": "Brain Games · Puzzles",
      "game.mathbrain.title": "MathBrain: Logic & IQ Puzzles",
      "game.mathbrain.en": "",
      "game.mathbrain.desc": "Math games for everyone: train your brain, solve puzzles and master mental math — from multiplication tables to logic and IQ challenges, plus a 2-player duel mode.",
      "game.xo.title": "XO DASH - Glow XO Game",
      "game.xo.en": "",
      "game.xo.desc": "A glowing Tic Tac Toe classic: challenge a smart AI or a friend on the same device, with 3×3, 4×4 and 5×5 grids and online multiplayer modes.",
      "game.chesspuzzles.title": "Chess: Puzzles & Tactics",
      "game.chesspuzzles.en": "",
      "game.chesspuzzles.desc": "Over 1000 puzzles and checkmate challenges inspired by legendary chess moments — train your brain and level up from beginner to advanced, fully offline.",
      "game.chessmaster.title": "Chess Master: Classic Board",
      "game.chessmaster.en": "",
      "game.chessmaster.desc": "Play chess offline: challenge the computer or a friend on the same device, with a level map, multiple board themes and global leaderboards.",
      "game.pulse.title": "",
      "game.pulse.en": "PULSE - Tap Tap Tap Reflex",
      "game.pulse.desc": "A fast reflex and reaction-speed game: find the blue target before time runs out and avoid the red decoys — in quick 10–60 second rounds.",
      "game.bazaar.title": "Bazaar Stories",
      "game.bazaar.en": "",
      "game.bazaar.desc": "A cozy merge game in an old bazaar: produce and merge fruits, bakery, flowers, seafood and spices, deliver customer orders, and earn stars to restore the shops and bring the market's stories back to life.",
      "game.colorpour.title": "Color Pour: Water Sort Puzzle",
      "game.colorpour.en": "",
      "game.colorpour.desc": "A cozy water-sort puzzle: pour layered colors between glass tubes and sort every color into its perfect home, mind the one-unit overflow per level, and clear 18 levels across 6 chapters to grow your sculpts piece by piece — mug, rocket, flower, cat, crown and cake.",
      "colorpour.watch": "Watch the video",
      "privacy": "Privacy Policy",
      "studio.title": "Who We Are",
      "studio.lead": "249X Games is the game team at <a href=\"https://smart.sd\" target=\"_blank\" rel=\"noopener\">SmartTeam</a>. We turn small, fun ideas into light, fast games that reach screens through the stores.",
      "studio.card1t": "Mobile Games",
      "studio.card1d": "Light, fast Android games designed for short sessions and instant fun, anywhere.",
      "studio.card2t": "PC Games",
      "studio.card2d": "Bigger titles built for big screens — starting with our upcoming",
      "studio.card3t": "Brain & Puzzle Games",
      "studio.card3d": "Our specialty: brain-training, chess and puzzle games that respect the player's time.",
      "process1t": "Idea & Fun First",
      "process1d": "We start from one clear moment of play: is it fun within the first thirty seconds?",
      "process2t": "Design & Build",
      "process2d": "A distinctive look, smooth gameplay feel, and light performance on most devices.",
      "process3t": "Publish & Support",
      "process3d": "We ship on Google Play, listen to players, and keep improving our games.",
      "cta.title": "Have a game idea?",
      "cta.desc": "We're always building the next title. For support on any published game, email us at <a class=\"cta-mail\" href=\"mailto:info@smart.sd\" dir=\"ltr\">info@smart.sd</a> or through the app's Google Play page — for partnerships, visit SmartTeam.",
      "cta.btn": "Visit SmartTeam",
      "footer.tagline": "Mobile and PC games by 249X Games — brain games, chess, merge puzzles, reflex challenges, and action on its way.",
      "footer.sections": "Site Sections",
      "footer.play": "Our Games on Google Play",
      "footer.legal": "Legal",
      "legal.math": "MathBrain Privacy",
      "legal.xo": "XO DASH Privacy",
      "legal.chess": "Chess Master Privacy",
      "legal.pulse": "PULSE Privacy",
      "legal.bazaar": "Bazaar Stories Privacy",
      "legal.bazaarTerms": "Bazaar Stories Terms",
      "legal.colorpour": "Color Pour Privacy",
      "legal.colorpourTerms": "Color Pour Terms",
      "legal.terms": "XO DASH Terms",
      "footer.rights": "©",
      "footer.rights2": "All rights reserved by SmartTeam.",
      "docTitle": "249X Games | A SmartTeam Game Studio",
      "menu.open": "Open menu",
      "menu.close": "Close menu",
      "toggleLabel": "العربية"
    }
  };

  function detectLang() {
    if (window.__x249Lang === "ar" || window.__x249Lang === "en") return window.__x249Lang;
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < langs.length; i++) {
      var code = String(langs[i] || "").toLowerCase().split("-")[0];
      if (code === "ar" || code === "en") return code;
    }
    return "ar";
  }

  var ASTRO_BANNERS = {
    ar: "assets/images/games/astro-blast/banner-ar.png",
    en: "assets/images/games/astro-blast/banner-en.png"
  };

  function applyLang(lang) {
    var dict = I18N[lang] || I18N.ar;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = dict.docTitle;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (dict[key] !== undefined) el.alt = dict[key];
    });
    var label = document.getElementById("langToggleLabel");
    if (label) label.textContent = dict.toggleLabel;
    var banner = document.getElementById("astroBanner");
    if (banner) banner.src = ASTRO_BANNERS[lang];
    var navToggle = document.getElementById("navToggle");
    if (navToggle && !navToggle.classList.contains("is-open")) navToggle.setAttribute("aria-label", dict["menu.open"]);
    try { localStorage.setItem("x249-lang", lang); } catch (e) { /* private mode */ }
    window.__x249Lang = lang;
  }

  var currentLang = detectLang();
  applyLang(currentLang);

  var langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", function () {
      currentLang = currentLang === "ar" ? "en" : "ar";
      applyLang(currentLang);
    });
  }

  /* ============ سنة التذييل ============ */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ============ ظل الترويسة عند التمرير ============ */
  var header = document.getElementById("siteHeader");
  var onScroll = function () {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ============ قائمة الجوال ============ */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", I18N[currentLang][open ? "menu.close" : "menu.open"]);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", I18N[currentLang]["menu.open"]);
      }
    });
  }

  /* ============ ظهور العناصر عند التمرير ============ */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ============ تصفية الألعاب ============ */
  var chips = document.querySelectorAll(".filter-chip");
  var cards = document.querySelectorAll(".game-card");
  var emptyMsg = document.getElementById("gamesEmpty");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("is-active"); c.setAttribute("aria-pressed", "false"); });
      chip.classList.add("is-active");
      chip.setAttribute("aria-pressed", "true");
      var filter = chip.getAttribute("data-filter");
      var visible = 0;
      cards.forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) visible++;
      });
      if (emptyMsg) emptyMsg.hidden = visible !== 0;
    });
  });

  /* ============ مشغل الفيديو عند الطلب ============ */
  document.querySelectorAll(".video-facade").forEach(function (facade) {
    var loadVideo = function () {
      if (facade.querySelector("iframe")) return;
      var videoId = facade.getAttribute("data-video-id");
      if (!videoId) return;
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube.com/embed/" + videoId + "?autoplay=1&rel=0";
      iframe.title = facade.getAttribute("aria-label") || "Gameplay video";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      facade.innerHTML = "";
      facade.appendChild(iframe);
      facade.removeAttribute("role");
      facade.removeAttribute("tabindex");
      facade.removeAttribute("aria-label");
      facade.removeAttribute("data-video-id");
      facade.style.cursor = "default";
    };
    facade.addEventListener("click", loadVideo);
    facade.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); loadVideo(); }
    });
  });
})();
