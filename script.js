(() => {
  "use strict";

  // =========================================================================
  // 1. Kamus Bilingual (ID / EN)
  // =========================================================================
  const I18N = {
    id: {
      "a11y.skip": "Lompat ke konten utama",
      "nav.home": "Beranda",
      "nav.about": "Tentang Saya",
      "nav.skills": "Kemampuan",
      "nav.projects": "Proyek",
      "nav.contact": "Kontak",
      "nav.hire": "Hubungi Saya",
      "nav.vibeLabel": "Suasana Visual",

      "hero.badge": "Informatics Student · Eco & Art-Driven Web Developer",
      "hero.greeting": "Halo, saya",
      "hero.motto": "“Selama ada kemauan pasti ada jalan.”",
      "hero.subtitle":
        "Mahasiswa Sistem Informasi di Universitas Pamulang Kampus Serang yang memadukan kecintaan pada alam, ketelitian seni, dan kepedulian terhadap sesama dengan kemajuan teknologi web modern.",
      "hero.valNature": "Cinta Alam & Makhluk Hidup",
      "hero.valArt": "Seni & Presisi Detail",
      "hero.valHuman": "Peduli Sesama",
      "hero.valModern": "Teknologi Modern",
      "hero.ctaProjects": "Lihat Proyek Saya",
      "hero.ctaAbout": "Profil Lengkap",
      "hero.statProjects": "Proyek",
      "hero.statFramework": "Framework",
      "hero.statPassion": "Dedikasi",
      "hero.liveStatus": "Terbuka Kolaborasi",
      "hero.scrollCue": "Jelajahi Karya & Cerita",

      "ribbon.nature": "Cinta Alam & Makhluk Hidup",
      "ribbon.art": "Seni & Presisi Detail",
      "ribbon.human": "Humanis & Peduli Sesama",
      "ribbon.tech": "Teknologi Web Modern",
      "ribbon.motto": "Selama ada kemauan pasti ada jalan",

      "about.tag": "01 / Tentang Saya",
      "about.title": "Harmoni Alam, Seni & Teknologi Modern",
      "about.subtitle":
        "Mengenal nilai hidup, kecintaan terhadap makhluk hidup dan estetika, serta dedikasi saya dalam bidang Sistem Informasi.",
      "about.lead":
        "Saya M. Fajri Algifari (Vazrull) — mahasiswa Sistem Informasi yang percaya bahwa kemajuan teknologi modern harus berjalan selaras dengan kelestarian alam, kehangatan sesama manusia, dan keindahan seni.",
      "about.body":
        "Menempuh studi di Universitas Pamulang Kampus Serang, saya dikenal teliti dan perfeksionis dalam merancang antarmuka maupun struktur kode. Kecintaan saya pada lingkungan, hewan, tumbuhan, serta karya seni menginspirasi gaya desain yang bersih, berani, namun tetap humanis. Dengan tekad “Selama ada kemauan pasti ada jalan”, saya terus berkembang menciptakan solusi web yang bermanfaat.",
      "about.h1Title": "Presisi & Estetika Seni",
      "about.h1Desc": "Detail UI yang rapi, simetris, nyaman dipandang, dan responsif di setiap ukuran layar.",
      "about.h2Title": "Humanis & Progresif",
      "about.h2Desc": "Mendukung inovasi teknologi modern yang ramah lingkungan dan memberi dampak positif bagi sesama.",
      "about.infoTitle": "Informasi Diri",
      "about.lblName": "Nama Lengkap",
      "about.lblNick": "Nama Panggilan",
      "about.lblNim": "NIM",
      "about.lblCampus": "Kampus",
      "about.lblMajor": "Program Studi",
      "about.lblEmail": "Email",
      "about.p1Label": "Alam",
      "about.p2Label": "Seni",
      "about.p3Label": "Sesama",
      "about.p4Label": "Teknologi",
      "about.nowLabel": "Fokus Saat Ini",
      "about.nowDesc": "UI/UX Ekspresif · Sistem Informasi Web · Java & Full-Stack Craftsmanship",

      "skills.tag": "02 / Kemampuan",
      "skills.title": "Keahlian Teknis & Framework",
      "skills.subtitle":
        "Perpaduan keterampilan teknis yang terstruktur, ketelitian visual, dan perangkat pengembangan web modern.",
      "skills.cat1": "Frontend & UI Web",
      "skills.cat1Desc": "Membangun antarmuka website modern yang responsif di perangkat desktop maupun mobile.",
      "skills.cat2": "Backend & Basis Data",
      "skills.cat2Desc": "Pengelolaan data, pembuatan API sederhana, serta perancangan database relasional.",
      "skills.cat3": "Sistem Informasi & Seni UI",
      "skills.cat3Desc": "Alur kerja kolaboratif, perancangan sistem terstruktur, dan estetika antarmuka.",

      "projects.tag": "03 / Daftar Proyek",
      "projects.title": "Proyek & Karya Pilihan",
      "projects.filterAll": "Semua (6)",
      "projects.filterFullstack": "Full-Stack",
      "projects.filterFrontend": "Frontend",
      "projects.detailsBtn": "Detail Proyek",
      "projects.liveDemo": "Demo Langsung",
      "projects.sourceCode": "Lihat GitHub",

      "modal.challenge": "Tantangan",
      "modal.solution": "Solusi & Fitur",

      "contact.tag": "04 / Kontak",
      "contact.title": "Mari Terhubung & Berkolaborasi",
      "contact.subtitle":
        "Terbuka untuk diskusi proyek web, kolaborasi komunitas peduli lingkungan & teknologi, atau peluang magang.",
      "contact.directTitle": "Kanal Langsung",
      "contact.directDesc":
        "Hubungi saya melalui email atau ikuti aktivitas karya saya di media sosial berikut.",
      "contact.emailLabel": "Email",
      "contact.copyBtn": "Salin",
      "contact.locationLabel": "Domisili & Kampus",
      "contact.socialLabel": "Media Sosial",
      "contact.formName": "Nama Lengkap",
      "contact.formNamePh": "Nama Anda",
      "contact.formEmail": "Alamat Email",
      "contact.formEmailPh": "nama@email.com",
      "contact.formSubject": "Subjek",
      "contact.formSubjectPh": "Diskusi proyek atau kolaborasi",
      "contact.formMessage": "Pesan",
      "contact.formMessagePh": "Tulis pesan Anda di sini...",
      "contact.formSubmit": "Kirim Pesan",

      "footer.rights": "NIM 241091700348 · Sistem Informasi UNPAM Serang.",
      "footer.top": "Ke Atas ↑",

      "toast.copied": "Email berhasil disalin ke clipboard!",
      "toast.copyFail": "Gagal menyalin email secara otomatis.",
      "toast.nimCopied": "NIM berhasil disalin!",
      "toast.formError": "Mohon lengkapi semua kolom dengan alamat email yang valid.",
      "toast.formSuccess": "Terima kasih! Pesan Anda berhasil divalidasi dan siap dikirim (mode portofolio statis)."
    },
    en: {
      "a11y.skip": "Skip to main content",
      "nav.home": "Home",
      "nav.about": "About Me",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.contact": "Contact",
      "nav.hire": "Contact Me",
      "nav.vibeLabel": "Visual Atmosphere",

      "hero.badge": "Informatics Student · Eco & Art-Driven Web Developer",
      "hero.greeting": "Hi, I'm",
      "hero.motto": "“Where there is a will, there is a way.”",
      "hero.subtitle":
        "Information Systems student at Universitas Pamulang (Serang Campus) combining a deep love for nature, artistic precision, and empathy for people with modern web technology.",
      "hero.valNature": "Nature & Living Beings",
      "hero.valArt": "Art & Detail Precision",
      "hero.valHuman": "People-Centered",
      "hero.valModern": "Modern Technology",
      "hero.ctaProjects": "View My Projects",
      "hero.ctaAbout": "Full Profile",
      "hero.statProjects": "Projects",
      "hero.statFramework": "Framework",
      "hero.statPassion": "Dedication",
      "hero.liveStatus": "Open to Collaborate",
      "hero.scrollCue": "Explore My Work & Story",

      "ribbon.nature": "Love for Nature & Living Beings",
      "ribbon.art": "Art & Detail Precision",
      "ribbon.human": "Humane & People-Centered",
      "ribbon.tech": "Modern Web Technology",
      "ribbon.motto": "Where there is a will, there is a way",

      "about.tag": "01 / About Me",
      "about.title": "Harmony of Nature, Art & Modern Tech",
      "about.subtitle":
        "Exploring my core values, appreciation for living creatures and visual art, and dedication to Information Systems.",
      "about.lead":
        "I'm M. Fajri Algifari (Vazrull) — an Information Systems student who believes modern technological progress should walk hand in hand with nature preservation, human kindness, and artistic beauty.",
      "about.body":
        "Studying at Universitas Pamulang (Serang Campus), I am detail-oriented and perfectionist when crafting interfaces and clean code. My love for the environment, animals, plants, and the arts inspires bold yet humane visual designs. Guided by “Where there is a will, there is a way”, I keep growing to build meaningful web solutions.",
      "about.h1Title": "Precision & Artistic Craft",
      "about.h1Desc": "Clean, balanced UI details crafted with care and responsive across every screen size.",
      "about.h2Title": "Humane & Progressive",
      "about.h2Desc": "Supporting modern, eco-conscious technology that creates positive impact for others.",
      "about.infoTitle": "Personal Information",
      "about.lblName": "Full Name",
      "about.lblNick": "Nickname",
      "about.lblNim": "Student ID (NIM)",
      "about.lblCampus": "Campus",
      "about.lblMajor": "Study Program",
      "about.lblEmail": "Email",
      "about.p1Label": "Nature",
      "about.p2Label": "Art",
      "about.p3Label": "People",
      "about.p4Label": "Technology",
      "about.nowLabel": "Currently Exploring",
      "about.nowDesc": "Expressive UI/UX · Web Information Systems · Java & Full-Stack Craftsmanship",

      "skills.tag": "02 / Skills",
      "skills.title": "Technical Skills & Frameworks",
      "skills.subtitle":
        "Structured technical engineering paired with visual attention to detail and modern web tooling.",
      "skills.cat1": "Frontend & Web UI",
      "skills.cat1Desc": "Crafting modern responsive layouts that adapt cleanly across desktop and mobile screens.",
      "skills.cat2": "Backend & Database",
      "skills.cat2Desc": "Managing application data, building RESTful endpoints, and designing relational tables.",
      "skills.cat3": "Information Systems & UI Art",
      "skills.cat3Desc": "Collaborative workflows, structured system modeling, and thoughtful interface aesthetics.",

      "projects.tag": "03 / Portfolio Projects",
      "projects.title": "Selected Projects & Works",
      "projects.filterAll": "All (6)",
      "projects.filterFullstack": "Full-Stack",
      "projects.filterFrontend": "Frontend",
      "projects.detailsBtn": "Case Study",
      "projects.liveDemo": "Live Demo",
      "projects.sourceCode": "View GitHub",

      "modal.challenge": "Challenge",
      "modal.solution": "Solution & Features",

      "contact.tag": "04 / Contact",
      "contact.title": "Let's Connect & Collaborate",
      "contact.subtitle":
        "Open to web project discussions, environmental & tech community collaborations, or internship opportunities.",
      "contact.directTitle": "Direct Channels",
      "contact.directDesc":
        "Reach out via email or connect with me on any of the social platforms below.",
      "contact.emailLabel": "Email",
      "contact.copyBtn": "Copy",
      "contact.locationLabel": "Location & Campus",
      "contact.socialLabel": "Social Media",
      "contact.formName": "Full Name",
      "contact.formNamePh": "Your Name",
      "contact.formEmail": "Email Address",
      "contact.formEmailPh": "you@email.com",
      "contact.formSubject": "Subject",
      "contact.formSubjectPh": "Project inquiry or collaboration",
      "contact.formMessage": "Message",
      "contact.formMessagePh": "Write your message here...",
      "contact.formSubmit": "Send Message",

      "footer.rights": "NIM 241091700348 · Information Systems UNPAM Serang.",
      "footer.top": "Back to Top ↑",

      "toast.copied": "Email copied to clipboard!",
      "toast.copyFail": "Unable to copy email automatically.",
      "toast.nimCopied": "Student ID copied!",
      "toast.formError": "Please complete all fields with a valid email address.",
      "toast.formSuccess": "Thank you! Your message passed validation (static portfolio demo)."
    }
  };

  const ROLE_TICKER = {
    id: ["Nature-Inspired Builder", "Detail-Oriented UI Crafter", "Human-Centered Problem Solver", "Modern Web Explorer"],
    en: ["Nature-Inspired Builder", "Detail-Oriented UI Crafter", "Human-Centered Problem Solver", "Modern Web Explorer"]
  };

  const PILLARS = {
    id: {
      nature: { icon: "bi-tree-fill", title: "Selaras dengan Alam & Makhluk Hidup", desc: "Terinspirasi dari ketenangan hutan, tumbuhan, dan satwa—menghadirkan desain digital yang terasa organik, segar, dan tidak melelahkan mata." },
      art: { icon: "bi-palette-fill", title: "Seni, Presisi & Detail", desc: "Setiap spasi, warna, dan tipografi dirancang seperti karya seni: rapi, simetris, dan bermakna untuk pengalaman yang menyenangkan." },
      human: { icon: "bi-heart-fill", title: "Peduli Sesama & Humanis", desc: "Teknologi bukan hanya soal fungsi, tapi juga empati—membangun antarmuka yang ramah, inklusif, dan memberi dampak positif." },
      tech: { icon: "bi-cpu-fill", title: "Teknologi Modern & Progresif", desc: "Memadukan estetika alami dengan framework modern, kode bersih, dan performa agar solusi web tetap relevan dan andal." }
    },
    en: {
      nature: { icon: "bi-tree-fill", title: "In Harmony with Nature & Living Beings", desc: "Inspired by forests, plants, and wildlife—creating digital experiences that feel organic, refreshing, and easy on the eyes." },
      art: { icon: "bi-palette-fill", title: "Art, Precision & Detail", desc: "Every spacing, color, and type choice is crafted like art: clean, balanced, and meaningful for a delightful experience." },
      human: { icon: "bi-heart-fill", title: "People-Centered & Humane", desc: "Technology is not just function, but empathy—building friendly, inclusive interfaces that create positive impact." },
      tech: { icon: "bi-cpu-fill", title: "Modern & Progressive Technology", desc: "Blending natural aesthetics with modern frameworks, clean code, and performance so web solutions stay relevant and reliable." }
    }
  };

  // =========================================================================
  // 2. Daftar 6 Proyek Portofolio
  // =========================================================================
  const PROJECTS = [
    {
      id: "siakad-mini",
      category: "fullstack",
      theme: "preview-theme-cyan",
      metric: "PHP + MySQL",
      mockup: "dashboard",
      tech: ["HTML5", "Bootstrap 5", "PHP", "MySQL", "JavaScript"],
      liveUrl: "https://github.com/fajrialgifari-stack",
      repoUrl: "https://github.com/fajrialgifari-stack",
      idLang: {
        categoryLabel: "Full-Stack · Tugas Sistem Informasi",
        title: "SIAKAD Mini — Sistem Informasi Akademik",
        desc: "Aplikasi web pengelolaan data mahasiswa, pengisian KRS, dan rekap nilai semester berbasis Bootstrap 5 dan MySQL.",
        challenge: "Pengelolaan data mahasiswa dan nilai mata kuliah secara manual sering menimbulkan duplikasi data serta keterlambatan rekap.",
        solution: "Merancang database relasional (ERD) untuk mahasiswa, dosen, dan mata kuliah beserta fitur login multi-role dan cetak KHS otomatis."
      },
      en: {
        categoryLabel: "Full-Stack · Information System",
        title: "SIAKAD Mini — Academic Information System",
        desc: "Web application for student records, course registration (KRS), and semester grade reporting built with Bootstrap 5 and MySQL.",
        challenge: "Manual tracking of student enrollments and course grades often caused duplicate records and slow reporting.",
        solution: "Designed a normalized relational schema (ERD) with multi-role authentication and automated grade transcript views."
      }
    },
    {
      id: "e-kantin-unpam",
      category: "fullstack",
      theme: "preview-theme-emerald",
      metric: "Flutter + SQLite",
      mockup: "mobile",
      tech: ["Flutter", "Dart", "SQLite (sqflite)", "Material UI"],
      liveUrl: "https://github.com/fajrialgifari-stack",
      repoUrl: "https://github.com/fajrialgifari-stack",
      idLang: {
        categoryLabel: "Full-Stack · Mobile App (Flutter)",
        title: "E-Kantin UNPAM — Aplikasi Kantin Digital",
        desc: "Aplikasi kantin digital berbasis Flutter & SQLite dengan login NIM/Username, mode tamu, keranjang, checkout, promo, dan dashboard admin.",
        challenge: "Mahasiswa membutuhkan akses cepat untuk melihat menu kantin, promo, dan memesan makanan tanpa antre lama, sementara pengelola butuh CRUD produk dan pantau pesanan.",
        solution: "Membangun aplikasi multi-role (Admin & User) memakai Flutter dan SQLite (sqflite) dengan tabel users, products, carts, orders, serta promos lengkap dengan fitur upload gambar."
      },
      en: {
        categoryLabel: "Full-Stack · Mobile App (Flutter)",
        title: "E-Kantin UNPAM — Digital Canteen App",
        desc: "Flutter & SQLite digital canteen app featuring NIM/Username login, guest mode, cart, checkout, promos, chat, and an admin management dashboard.",
        challenge: "Students needed a fast way to browse canteen menus, check promos, and place orders without waiting in long queues, while admins needed easy product & order management.",
        solution: "Built a multi-role (Admin & User) Flutter application backed by SQLite (sqflite) with normalized tables for users, products, carts, orders, and promos."
      }
    },
    {
      id: "vazrull-portfolio",
      category: "frontend",
      theme: "preview-theme-violet",
      metric: "Bilingual ID/EN",
      mockup: "portfolio",
      tech: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript ES6+"],
      liveUrl: "https://github.com/fajrialgifari-stack",
      repoUrl: "https://github.com/fajrialgifari-stack",
      idLang: {
        categoryLabel: "Frontend · Pemrograman Web 1",
        title: "Website Portofolio Pribadi Glassmorphism",
        desc: "Portofolio interaktif responsif dengan gaya kaca modern, filter proyek dinamis, modal detail, dan fitur ganti bahasa ID/EN.",
        challenge: "Menampilkan identitas pribadi, keahlian, dan karya proyek secara profesional serta nyaman diakses dari HP maupun laptop.",
        solution: "Mengombinasikan grid & komponen Bootstrap 5 dengan CSS Glassmorphism kustom dan JavaScript vanilla tanpa ketergantungan build."
      },
      en: {
        categoryLabel: "Frontend · Web Programming 1",
        title: "Glassmorphism Personal Portfolio Website",
        desc: "Responsive interactive portfolio featuring frosted glass aesthetics, dynamic project filtering, detail modals, and ID/EN toggle.",
        challenge: "Presenting personal profile, skills, and project works cleanly across both mobile devices and desktop screens.",
        solution: "Combined Bootstrap 5 layout utilities with custom Glassmorphism CSS and modular vanilla JavaScript."
      }
    },
    {
      id: "shoppings-web",
      category: "fullstack",
      theme: "preview-theme-sky",
      metric: "Java EE + JSP",
      mockup: "shop",
      tech: ["Java EE", "JSP", "JSTL", "Bootstrap 5", "MySQL", "Jakarta EE"],
      liveUrl: "https://github.com/fajrialgifari-stack",
      repoUrl: "https://github.com/fajrialgifari-stack",
      idLang: {
        categoryLabel: "Full-Stack · NetBeans / Java Web",
        title: "Shoppings Web — Platform E-Commerce Multi-Kategori",
        desc: "Aplikasi web e-commerce berbasis Java EE & JSP dengan katalog produk, keranjang belanja, flash sale dengan countdown, panel admin, serta autentikasi multi-role (Admin & User).",
        challenge: "Membangun sistem e-commerce berbasis Java yang mengelola katalog produk multi-kategori, sesi pengguna, keranjang belanja dinamis, dan panel administrasi dalam satu aplikasi web.",
        solution: "Menerapkan pola MVC menggunakan Java Servlet sebagai Controller, JSP & JSTL sebagai View, serta DAO pattern untuk akses database MySQL. Dilengkapi fitur flash sale dengan countdown timer, filter kategori sidebar, wishlist, dan sistem ulasan bintang."
      },
      en: {
        categoryLabel: "Full-Stack · NetBeans / Java Web",
        title: "Shoppings Web — Multi-Category E-Commerce Platform",
        desc: "Java EE & JSP e-commerce web app featuring a product catalog, shopping cart, flash sale with countdown, admin panel, and multi-role authentication (Admin & User).",
        challenge: "Building a Java-based e-commerce system to manage multi-category product catalogs, user sessions, dynamic shopping carts, and an administration panel within a single web application.",
        solution: "Implemented the MVC pattern using Java Servlets as Controllers, JSP & JSTL as Views, and the DAO pattern for MySQL database access. Features include a flash sale countdown timer, sidebar category filter, wishlist, and a star-rating review system."
      }
    },
    {
      id: "web-pendaftaran",
      category: "frontend",
      theme: "preview-theme-amber",
      metric: "HTML + CSS + Form",
      mockup: "form",
      tech: ["HTML5", "CSS3", "JavaScript"],
      liveUrl: "https://github.com/fajrialgifari-stack",
      repoUrl: "https://github.com/fajrialgifari-stack",
      idLang: {
        categoryLabel: "Frontend · Tugas Pemrograman Web 1",
        title: "Website Pendaftaran Mahasiswa",
        desc: "Website multi-halaman (Beranda, Profil, Pendaftaran) dengan form registrasi lengkap mencakup input teks, email, password, tanggal lahir, radio button gender, dropdown program studi, checkbox minat, textarea, dan upload foto.",
        challenge: "Membangun website statis multi-halaman yang rapi dan terstruktur menggunakan HTML murni dan CSS kustom tanpa framework, dengan form yang mencakup berbagai jenis input.",
        solution: "Menerapkan semantic HTML5 (header, nav, main, section, footer) dan CSS eksternal untuk layout konsisten antar halaman, dilengkapi berbagai tipe input HTML5 untuk form pendaftaran yang lengkap."
      },
      en: {
        categoryLabel: "Frontend · Web Programming 1 Assignment",
        title: "Student Registration Website",
        desc: "Multi-page website (Home, Profile, Registration) with a complete registration form covering text, email, password, date, gender radio buttons, program study dropdown, interest checkboxes, textarea, and photo upload.",
        challenge: "Building a clean and structured multi-page static website using pure HTML and custom CSS without any framework, with a form covering various input types.",
        solution: "Applied semantic HTML5 (header, nav, main, section, footer) and external CSS for consistent layout across pages, combined with diverse HTML5 input types for a thorough registration form."
      }
    },
    {
      id: "js-dom-learning",
      category: "frontend",
      theme: "preview-theme-rose",
      metric: "Vanilla JS",
      mockup: "code",
      tech: ["HTML5", "CSS3", "JavaScript ES6", "DOM API"],
      liveUrl: "https://github.com/fajrialgifari-stack",
      repoUrl: "https://github.com/fajrialgifari-stack",
      idLang: {
        categoryLabel: "Frontend · Tugas Pemrograman Web 1",
        title: "JavaScript & DOM Manipulation Lab",
        desc: "Kumpulan latihan JavaScript mencakup function, object, method, array, dan manipulasi DOM — termasuk studi kasus kalkulator nilai akhir mahasiswa dengan bobot absensi, tugas, UTS, dan UAS.",
        challenge: "Memahami konsep dasar pemrograman JavaScript seperti function expression, object dengan method, dan cara memanipulasi elemen HTML secara dinamis menggunakan DOM API.",
        solution: "Mempraktikkan berbagai paradigma JS: function biasa, function expression, object literal dengan method hitungnilaiakhir(), manipulasi style & innerHTML via getElementById, getElementsByTagName, querySelector, dan loop pada NodeList."
      },
      en: {
        categoryLabel: "Frontend · Web Programming 1 Assignment",
        title: "JavaScript & DOM Manipulation Lab",
        desc: "JavaScript exercise collection covering functions, objects, methods, arrays, and DOM manipulation — including a student final grade calculator with weighted attendance, assignment, midterm, and final exam scores.",
        challenge: "Understanding core JavaScript concepts such as function expressions, objects with methods, and dynamically manipulating HTML elements using the DOM API.",
        solution: "Practiced multiple JS paradigms: regular functions, function expressions, object literals with methods (e.g. hitungnilaiakhir()), and DOM manipulation via getElementById, getElementsByTagName, querySelector, and NodeList iteration."
      }
    }
  ];

  // =========================================================================
  // 3. State & Referensi DOM
  // =========================================================================
  let currentLang = localStorage.getItem("vazrull_lang") === "en" ? "en" : "id";
  let currentTheme = localStorage.getItem("vazrull_theme") === "light" ? "light" : "dark";
  let currentVibe = ["aurora", "breeze", "blossom"].includes(localStorage.getItem("vazrull_vibe"))
    ? localStorage.getItem("vazrull_vibe") : "aurora";
  let currentFilter = "all";
  let currentPillar = "nature";
  let toastTimer = null;
  let roleTimer = null;
  let roleIndex = 0;

  const projectsGrid = document.getElementById("projectsGrid");
  const langButtons = document.querySelectorAll(".lang-btn");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeToggleIcon = document.getElementById("themeToggleIcon");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const vibeButtons = document.querySelectorAll(".vibe-dot");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyNimBtn = document.getElementById("copyNimBtn");
  const contactForm = document.getElementById("contactForm");
  const toastEl = document.getElementById("toast");
  const roleTicker = document.getElementById("roleTicker");
  const roleTickerText = document.getElementById("roleTickerText");
  const scrollProgressBar = document.getElementById("scrollProgressBar");
  const cursorAura = document.getElementById("cursorAura");

  const modalEl = document.getElementById("projectModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalChallenge = document.getElementById("modalChallenge");
  const modalSolution = document.getElementById("modalSolution");
  const modalTech = document.getElementById("modalTech");
  const modalLiveLink = document.getElementById("modalLiveLink");
  const modalRepoLink = document.getElementById("modalRepoLink");

  const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // =========================================================================
  // 4. Utilitas
  // =========================================================================
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.id[key] || key;
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3400);
  }

  function safeCopy(text, successKey) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(t(successKey))).catch(() => fallbackCopy(text, successKey));
    } else {
      fallbackCopy(text, successKey);
    }
  }
  function fallbackCopy(text, successKey) {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); showToast(t(successKey)); }
    catch { showToast(t("toast.copyFail")); }
    document.body.removeChild(ta);
  }

  // =========================================================================
  // 5. Render Proyek (Bespoke Mini Mockups)
  // =========================================================================
  function buildMockup(project) {
    const body = createEl("div", "mockup-body");
    const type = project.mockup;
    if (type === "dashboard") {
      const grid = createEl("div", "mini-ui-grid");
      grid.appendChild(createEl("div", "mini-ui-block"));
      grid.appendChild(createEl("div", "mini-ui-block alt"));
      grid.appendChild(createEl("div", "mini-ui-block wide"));
      body.appendChild(grid);
      const rows = createEl("div", "mini-ui-rows");
      [true, false].forEach((acc) => {
        const r = createEl("div", "mini-ui-row");
        r.appendChild(createEl("span", "dot"));
        r.appendChild(createEl("span", "bar" + (acc ? " accent" : "")));
        rows.appendChild(r);
      });
      body.appendChild(rows);
    } else if (type === "mobile") {
      const wrap = createEl("div", "mini-ui-mobile");
      const phone = createEl("div", "mini-phone");
      ["pbar", "pbar sm", "pbar", "pbar sm"].forEach((c) => phone.appendChild(createEl("div", c)));
      wrap.appendChild(phone);
      const side = createEl("div", "mini-ui-side");
      side.appendChild(createEl("div", "mockup-line w-90"));
      side.appendChild(createEl("div", "mockup-line w-75"));
      side.appendChild(createEl("div", "mockup-line w-55"));
      wrap.appendChild(side);
      body.appendChild(wrap);
    } else if (type === "portfolio") {
      body.appendChild(createEl("div", "mockup-line w-55"));
      const grid = createEl("div", "mini-ui-grid");
      grid.appendChild(createEl("div", "mini-ui-block"));
      grid.appendChild(createEl("div", "mini-ui-block alt"));
      body.appendChild(grid);
      body.appendChild(createEl("div", "mockup-line w-90"));
    } else if (type === "shop") {
      const shop = createEl("div", "mini-ui-shop");
      for (let i = 0; i < 3; i++) shop.appendChild(createEl("div", "mini-prod"));
      body.appendChild(shop);
      body.appendChild(createEl("div", "mockup-line w-75"));
    } else if (type === "form") {
      const form = createEl("div", "mini-ui-form");
      form.appendChild(createEl("div", "mini-input"));
      form.appendChild(createEl("div", "mini-input half"));
      form.appendChild(createEl("div", "mini-input"));
      form.appendChild(createEl("div", "mini-btn"));
      body.appendChild(form);
    } else if (type === "code") {
      const code = createEl("div", "mini-ui-code");
      code.innerHTML = '<span class="kw">const</span> <span class="fn">hitung</span> = (n) =&gt; {<br>&nbsp;&nbsp;<span class="kw">return</span> n * 0.3 + uts;<br>}';
      body.appendChild(code);
    } else {
      body.appendChild(createEl("div", "mockup-line w-90"));
      body.appendChild(createEl("div", "mockup-line w-75"));
      body.appendChild(createEl("div", "mockup-line w-55"));
    }
    return body;
  }

  function renderProjects() {
    if (!projectsGrid) return;
    projectsGrid.replaceChildren();

    const filtered = PROJECTS.filter((item) => currentFilter === "all" || item.category === currentFilter);

    filtered.forEach((project, idx) => {
      const copy = currentLang === "en" ? project.en : project.idLang;

      const col = createEl("div", "col-md-6 col-lg-4");
      const card = createEl("article", "glass-card glow-card project-card reveal is-visible");
      card.style.setProperty("--delay", `${idx * 50}ms`);

      const preview = createEl("div", `project-preview ${project.theme}`);
      const mockup = createEl("div", "preview-mockup");
      const top = createEl("div", "mockup-top");
      const dots = createEl("div", "mockup-dots");
      dots.appendChild(createEl("span")); dots.appendChild(createEl("span")); dots.appendChild(createEl("span"));
      top.appendChild(dots);
      top.appendChild(createEl("span", "mockup-pill", project.metric));
      mockup.appendChild(top);
      mockup.appendChild(buildMockup(project));
      preview.appendChild(mockup);

      const body = createEl("div", "project-body");
      body.appendChild(createEl("span", "project-category", copy.categoryLabel));
      body.appendChild(createEl("h3", "project-title", copy.title));
      body.appendChild(createEl("p", "project-desc", copy.desc));

      const techWrap = createEl("div", "project-tech");
      project.tech.forEach((techName) => techWrap.appendChild(createEl("span", "tech-pill", techName)));
      body.appendChild(techWrap);

      const actions = createEl("div", "project-actions");
      const detailsBtn = createEl("button", "btn btn-gradient btn-sm", t("projects.detailsBtn"));
      detailsBtn.type = "button";
      detailsBtn.addEventListener("click", () => openProjectModal(project));

      const repoLink = createEl("a", "btn btn-glass btn-sm", t("projects.sourceCode"));
      repoLink.href = project.repoUrl;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";

      actions.appendChild(detailsBtn);
      actions.appendChild(repoLink);
      body.appendChild(actions);

      card.appendChild(preview);
      card.appendChild(body);
      col.appendChild(card);
      projectsGrid.appendChild(col);
    });

    bindCardGlow();
  }

  // =========================================================================
  // 6. Bahasa (ID / EN)
  // =========================================================================
  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "id";
    localStorage.setItem("vazrull_lang", currentLang);
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });
    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    renderProjects();
    updatePillarPanel(currentPillar, true);
    syncRoleTicker(true);
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.lang;
      if (nextLang && nextLang !== currentLang) applyLanguage(nextLang);
    });
  });

  // =========================================================================
  // 7. Vibe / Atmosphere
  // =========================================================================
  function applyVibe(vibe) {
    currentVibe = ["aurora", "breeze", "blossom"].includes(vibe) ? vibe : "aurora";
    document.documentElement.setAttribute("data-vibe", currentVibe);
    localStorage.setItem("vazrull_vibe", currentVibe);
    vibeButtons.forEach((btn) => {
      const active = btn.dataset.vibe === currentVibe;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }
  vibeButtons.forEach((btn) => btn.addEventListener("click", () => applyVibe(btn.dataset.vibe)));

  // =========================================================================
  // 8. Filter & Modal Proyek
  // =========================================================================
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter || "all";
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderProjects();
    });
  });

  function openProjectModal(project) {
    if (!modalEl) return;
    const copy = currentLang === "en" ? project.en : project.idLang;
    modalCategory.textContent = copy.categoryLabel;
    modalTitle.textContent = copy.title;
    modalSummary.textContent = copy.desc;
    modalChallenge.textContent = copy.challenge;
    modalSolution.textContent = copy.solution;
    modalTech.replaceChildren();
    project.tech.forEach((item) => modalTech.appendChild(createEl("span", "tech-pill", item)));
    modalLiveLink.href = project.liveUrl;
    modalRepoLink.href = project.repoUrl;
    if (window.bootstrap && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  }

  // =========================================================================
  // 9. Navigasi, Scroll, Reveal, Glow
  // =========================================================================
  const navbarCollapseEl = document.getElementById("mainNavbar");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapseEl && navbarCollapseEl.classList.contains("show") && window.bootstrap && window.bootstrap.Collapse) {
        window.bootstrap.Collapse.getOrCreateInstance(navbarCollapseEl).hide();
      }
    });
  });

  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${id}`));
        }
      });
    }, { rootMargin: "-38% 0px -52% 0px" });
    sections.forEach((sec) => navObserver.observe(sec));
  }

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  function bindCardGlow() {
    if (prefersReducedMotion()) return;
    document.querySelectorAll(".glow-card").forEach((card) => {
      if (card.dataset.glowBound === "true") return;
      card.dataset.glowBound = "true";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });
  }

  // =========================================================================
  // 10. Scroll Progress, Cursor Aura, Parallax
  // =========================================================================
  function updateScrollProgress() {
    if (!scrollProgressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgressBar.style.width = `${pct}%`;
  }

  function initCursorAura() {
    if (!cursorAura || prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches) return;
    let raf = null, mx = 0, my = 0;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => { cursorAura.style.left = mx + "px"; cursorAura.style.top = my + "px"; raf = null; });
    }, { passive: true });
  }

  function initParallax() {
    if (prefersReducedMotion()) return;
    const layers = document.querySelectorAll(".parallax-layer");
    if (!layers.length) return;
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        layers.forEach((layer) => {
          const depth = parseFloat(layer.dataset.depth || "0.2");
          layer.style.transform = `translate3d(0, ${y * depth * 0.08}px, 0)`;
        });
        ticking = false;
      });
    }, { passive: true });
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });

  // =========================================================================
  // 11. Living Bioluminescent Canvas
  // =========================================================================
  function initLivingCanvas() {
    const canvas = document.getElementById("livingCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let animId = null;
    let mouse = { x: -9999, y: -9999 };

    function resize() {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function particleCount() {
      if (prefersReducedMotion()) return 0;
      if (w < 576) return 20;
      if (w < 992) return 32;
      return 48;
    }
    function makeParticle(randomY) {
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + Math.random() * 40,
        r: Math.random() * 2.2 + 0.8,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(Math.random() * 0.35 + 0.12),
        alpha: Math.random() * 0.5 + 0.2,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.008,
        warm: Math.random() > 0.45
      };
    }
    function rebuild() {
      resize();
      const count = particleCount();
      particles = Array.from({ length: count }, () => makeParticle(true));
      if (count === 0 && animId) { cancelAnimationFrame(animId); animId = null; ctx.clearRect(0, 0, w, h); }
      else if (count > 0 && !animId) animId = requestAnimationFrame(tick);
    }
    function colorFor(p, a) {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (p.warm) return isLight ? `rgba(217,119,6,${a})` : `rgba(251,191,36,${a})`;
      return isLight ? `rgba(5,150,105,${a})` : `rgba(52,211,153,${a})`;
    }
    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.pulse += p.pulseSpeed;
        p.x += p.vx + Math.sin(p.pulse) * 0.15;
        p.y += p.vy;
        if (p.y < -20 || p.x < -30 || p.x > w + 30) {
          particles[i] = makeParticle(false); particles[i].x = Math.random() * w; continue;
        }
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        if (dist < 90) { p.x += (dx / dist) * 0.6; p.y += (dy / dist) * 0.6; }
        const a = p.alpha * (0.65 + Math.sin(p.pulse) * 0.35);
        ctx.beginPath();
        ctx.fillStyle = colorFor(p, a);
        ctx.shadowColor = colorFor(p, a * 0.8);
        ctx.shadowBlur = 10;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 110 * 110) {
            const alpha = (1 - Math.sqrt(d2) / 110) * 0.12;
            ctx.strokeStyle = colorFor(a, alpha);
            ctx.lineWidth = 0.6;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(tick);
    }

    window.addEventListener("resize", () => { clearTimeout(resize._t); resize._t = setTimeout(rebuild, 120); });
    window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    window.addEventListener("mouseleave", () => { mouse.x = -9999; mouse.y = -9999; });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && animId) { cancelAnimationFrame(animId); animId = null; }
      else if (!document.hidden && !animId && particles.length) animId = requestAnimationFrame(tick);
    });
    rebuild();
  }

  // =========================================================================
  // 12. Role Ticker, Pillars, Counters, Tilt, Clock
  // =========================================================================
  function syncRoleTicker(reset) {
    if (!roleTickerText) return;
    const roles = ROLE_TICKER[currentLang] || ROLE_TICKER.id;
    if (reset) roleIndex = 0;
    roleTickerText.textContent = roles[roleIndex % roles.length];
    if (roleTimer) clearInterval(roleTimer);
    if (prefersReducedMotion()) return;
    roleTimer = setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      if (roleTicker) roleTicker.classList.add("swap");
      setTimeout(() => {
        roleTickerText.textContent = roles[roleIndex];
        if (roleTicker) roleTicker.classList.remove("swap");
      }, 220);
    }, 2800);
  }

  function updatePillarPanel(key, immediate) {
    currentPillar = PILLARS[currentLang][key] ? key : "nature";
    const panel = document.getElementById("pillarPanel");
    const icon = document.getElementById("pillarIcon");
    const title = document.getElementById("pillarTitle");
    const desc = document.getElementById("pillarDesc");
    const data = PILLARS[currentLang][currentPillar];
    if (!panel || !icon || !title || !desc || !data) return;
    const apply = () => {
      icon.innerHTML = `<i class="bi ${data.icon}"></i>`;
      title.textContent = data.title;
      desc.textContent = data.desc;
      panel.classList.remove("swap");
    };
    if (immediate || prefersReducedMotion()) { apply(); }
    else { panel.classList.add("swap"); setTimeout(apply, 180); }
  }

  function initPillars() {
    const tabs = document.querySelectorAll(".pillar-tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.pillar;
        tabs.forEach((t) => { t.classList.toggle("active", t === tab); t.setAttribute("aria-selected", String(t === tab)); });
        updatePillarPanel(key, false);
      });
    });
    updatePillarPanel(currentPillar, true);
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-count-target]");
    if (!counters.length) return;
    const animate = (el) => {
      if (el.dataset.counted === "true") return;
      el.dataset.counted = "true";
      const target = parseInt(el.dataset.countTarget, 10) || 0;
      const suffix = el.dataset.countSuffix || "";
      if (prefersReducedMotion()) { el.textContent = target + suffix; return; }
      const duration = 1200;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { animate(e.target); obs.unobserve(e.target); } });
      }, { threshold: 0.6 });
      counters.forEach((c) => obs.observe(c));
    } else {
      counters.forEach(animate);
    }
  }

  function initTilt() {
    if (prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches) return;
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      let raf = null;
      card.addEventListener("mousemove", (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-2px)`;
          raf = null;
        });
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  function initClock() {
    const el = document.getElementById("localClock");
    if (!el) return;
    const tick = () => {
      try {
        const fmt = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Jakarta" });
        el.textContent = fmt.format(new Date()) + " WIB";
      } catch { el.textContent = ""; }
    };
    tick();
    setInterval(tick, 15000);
  }

  // =========================================================================
  // 13. Copy & Form
  // =========================================================================
  if (copyEmailBtn) copyEmailBtn.addEventListener("click", () => safeCopy("fajrialgifaribackup@gmail.com", "toast.copied"));
  if (copyNimBtn) copyNimBtn.addEventListener("click", () => safeCopy("241091700348", "toast.nimCopied"));

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const subject = contactForm.subject.value.trim();
      const message = contactForm.message.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !emailValid || !subject || !message) { showToast(t("toast.formError")); return; }
      const submitBtn = document.getElementById("submitContactBtn");
      if (submitBtn) { submitBtn.disabled = true; submitBtn.style.opacity = "0.75"; }
      setTimeout(() => {
        showToast(t("toast.formSuccess"));
        contactForm.reset();
        if (submitBtn) { submitBtn.disabled = false; submitBtn.style.opacity = ""; }
      }, 450);
    });
  }

  // =========================================================================
  // 14. Tema & Inisialisasi
  // =========================================================================
  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem("vazrull_theme", currentTheme);
    if (themeColorMeta) themeColorMeta.setAttribute("content", currentTheme === "light" ? "#f2f8f4" : "#05100d");
    if (themeToggleBtn) {
      const isLight = currentTheme === "light";
      themeToggleBtn.setAttribute("aria-pressed", String(isLight));
      themeToggleBtn.setAttribute("title", isLight ? "Ganti ke Mode Gelap" : "Ganti ke Mode Terang");
    }
    if (themeToggleIcon) themeToggleIcon.className = currentTheme === "light" ? "bi bi-moon-stars-fill" : "bi bi-sun-fill";
  }

  if (themeToggleBtn) themeToggleBtn.addEventListener("click", () => applyTheme(currentTheme === "dark" ? "light" : "dark"));

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyTheme(currentTheme);
  applyVibe(currentVibe);
  applyLanguage(currentLang);
  bindCardGlow();
  initCursorAura();
  initParallax();
  initLivingCanvas();
  initPillars();
  initCounters();
  initTilt();
  initClock();
  updateScrollProgress();
})();
