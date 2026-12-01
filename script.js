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
      "toast.formError": "Please complete all fields with a valid email address.",
      "toast.formSuccess": "Thank you! Your message passed validation (static portfolio demo)."
    }
  };

  // =========================================================================
  // 2. Daftar 6 Proyek Portofolio (Memenuhi Syarat Minimal 5 Proyek)
  // =========================================================================
  const PROJECTS = [
    {
      id: "siakad-mini",
      category: "fullstack",
      theme: "preview-theme-cyan",
      label: "SIAKAD Mini",
      metric: "PHP + MySQL",
      tech: ["HTML5", "Bootstrap 5", "PHP", "MySQL", "JavaScript"],
      liveUrl: "https://github.com/fajrialgifari-stack",
      repoUrl: "https://github.com/fajrialgifari-stack",
      idLang: {
        categoryLabel: "Full-Stack · Tugas Sistem Informasi",
        title: "SIAKAD Mini — Sistem Informasi Akademik",
        desc: "Aplikasi web pengelolaan data mahasiswa, pengisian KRS, dan rekap nilai semester berbasis Bootstrap 5 dan MySQL.",
        challenge:
          "Pengelolaan data mahasiswa dan nilai mata kuliah secara manual sering menimbulkan duplikasi data serta keterlambatan rekap.",
        solution:
          "Merancang database relasional (ERD) untuk mahasiswa, dosen, dan mata kuliah beserta fitur login multi-role dan cetak KHS otomatis."
      },
      en: {
        categoryLabel: "Full-Stack · Information System",
        title: "SIAKAD Mini — Academic Information System",
        desc: "Web application for student records, course registration (KRS), and semester grade reporting built with Bootstrap 5 and MySQL.",
        challenge:
          "Manual tracking of student enrollments and course grades often caused duplicate records and slow reporting.",
        solution:
          "Designed a normalized relational schema (ERD) with multi-role authentication and automated grade transcript views."
      }
    },
    {
      id: "e-kantin-unpam",
      category: "fullstack",
      theme: "preview-theme-emerald",
      label: "E-Kantin UNPAM",
      metric: "Flutter + SQLite",
      tech: ["Flutter", "Dart", "SQLite (sqflite)", "Material UI"],
      liveUrl: "https://github.com/fajrialgifari-stack",
      repoUrl: "https://github.com/fajrialgifari-stack",
      idLang: {
        categoryLabel: "Full-Stack · Mobile App (Flutter)",
        title: "E-Kantin UNPAM — Aplikasi Kantin Digital",
        desc: "Aplikasi kantin digital berbasis Flutter & SQLite dengan login NIM/Username, mode tamu, keranjang, checkout, promo, dan dashboard admin.",
        challenge:
          "Mahasiswa membutuhkan akses cepat untuk melihat menu kantin, promo, dan memesan makanan tanpa antre lama, sementara pengelola butuh CRUD produk dan pantau pesanan.",
        solution:
          "Membangun aplikasi multi-role (Admin & User) memakai Flutter dan SQLite (sqflite) dengan tabel users, products, carts, orders, serta promos lengkap dengan fitur upload gambar."
      },
      en: {
        categoryLabel: "Full-Stack · Mobile App (Flutter)",
        title: "E-Kantin UNPAM — Digital Canteen App",
        desc: "Flutter & SQLite digital canteen app featuring NIM/Username login, guest mode, cart, checkout, promos, chat, and an admin management dashboard.",
        challenge:
          "Students needed a fast way to browse canteen menus, check promos, and place orders without waiting in long queues, while admins needed easy product & order management.",
        solution:
          "Built a multi-role (Admin & User) Flutter application backed by SQLite (sqflite) with normalized tables for users, products, carts, orders, and promos."
      }
    },
    {
      id: "vazrull-portfolio",
      category: "frontend",
      theme: "preview-theme-violet",
      label: "Vazrull.dev",
      metric: "Bilingual ID/EN",
      tech: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript ES6+"],
      liveUrl: "https://github.com/fajrialgifari-stack",
      repoUrl: "https://github.com/fajrialgifari-stack",
      idLang: {
        categoryLabel: "Frontend · Pemrograman Web 1",
        title: "Website Portofolio Pribadi Glassmorphism",
        desc: "Portofolio interaktif responsif dengan gaya kaca modern, filter proyek dinamis, modal detail, dan fitur ganti bahasa ID/EN.",
        challenge:
          "Menampilkan identitas pribadi, keahlian, dan karya proyek secara profesional serta nyaman diakses dari HP maupun laptop.",
        solution:
          "Mengombinasikan grid & komponen Bootstrap 5 dengan CSS Glassmorphism kustom dan JavaScript vanilla tanpa ketergantungan build."
      },
      en: {
        categoryLabel: "Frontend · Web Programming 1",
        title: "Glassmorphism Personal Portfolio Website",
        desc: "Responsive interactive portfolio featuring frosted glass aesthetics, dynamic project filtering, detail modals, and ID/EN toggle.",
        challenge:
          "Presenting personal profile, skills, and project works cleanly across both mobile devices and desktop screens.",
        solution:
          "Combined Bootstrap 5 layout utilities with custom Glassmorphism CSS and modular vanilla JavaScript."
      }
    },
    {
      id: "shoppings-web",
      category: "fullstack",
      theme: "preview-theme-sky",
      label: "Shoppings Web",
      metric: "Java EE + JSP",
      tech: ["Java EE", "JSP", "JSTL", "Bootstrap 5", "MySQL", "Jakarta EE"],
      liveUrl: "https://github.com/fajrialgifari-stack",
      repoUrl: "https://github.com/fajrialgifari-stack",
      idLang: {
        categoryLabel: "Full-Stack · NetBeans / Java Web",
        title: "Shoppings Web — Platform E-Commerce Multi-Kategori",
        desc: "Aplikasi web e-commerce berbasis Java EE & JSP dengan katalog produk, keranjang belanja, flash sale dengan countdown, panel admin, serta autentikasi multi-role (Admin & User).",
        challenge:
          "Membangun sistem e-commerce berbasis Java yang mengelola katalog produk multi-kategori, sesi pengguna, keranjang belanja dinamis, dan panel administrasi dalam satu aplikasi web.",
        solution:
          "Menerapkan pola MVC menggunakan Java Servlet sebagai Controller, JSP & JSTL sebagai View, serta DAO pattern untuk akses database MySQL. Dilengkapi fitur flash sale dengan countdown timer, filter kategori sidebar, wishlist, dan sistem ulasan bintang."
      },
      en: {
        categoryLabel: "Full-Stack · NetBeans / Java Web",
        title: "Shoppings Web — Multi-Category E-Commerce Platform",
        desc: "Java EE & JSP e-commerce web app featuring a product catalog, shopping cart, flash sale with countdown, admin panel, and multi-role authentication (Admin & User).",
        challenge:
          "Building a Java-based e-commerce system to manage multi-category product catalogs, user sessions, dynamic shopping carts, and an administration panel within a single web application.",
        solution:
          "Implemented the MVC pattern using Java Servlets as Controllers, JSP & JSTL as Views, and the DAO pattern for MySQL database access. Features include a flash sale countdown timer, sidebar category filter, wishlist, and a star-rating review system."
      }
    },
    {
      id: "web-pendaftaran",
      category: "frontend",
      theme: "preview-theme-amber",
      label: "Web Pendaftaran",
      metric: "HTML + CSS + Form",
      tech: ["HTML5", "CSS3", "JavaScript"],
      liveUrl: "https://github.com/fajrialgifari-stack",
      repoUrl: "https://github.com/fajrialgifari-stack",
      idLang: {
        categoryLabel: "Frontend · Tugas Pemrograman Web 1",
        title: "Website Pendaftaran Mahasiswa",
        desc: "Website multi-halaman (Beranda, Profil, Pendaftaran) dengan form registrasi lengkap mencakup input teks, email, password, tanggal lahir, radio button gender, dropdown program studi, checkbox minat, textarea, dan upload foto.",
        challenge:
          "Membangun website statis multi-halaman yang rapi dan terstruktur menggunakan HTML murni dan CSS kustom tanpa framework, dengan form yang mencakup berbagai jenis input.",
        solution:
          "Menerapkan semantic HTML5 (header, nav, main, section, footer) dan CSS eksternal untuk layout konsisten antar halaman, dilengkapi berbagai tipe input HTML5 untuk form pendaftaran yang lengkap."
      },
      en: {
        categoryLabel: "Frontend · Web Programming 1 Assignment",
        title: "Student Registration Website",
        desc: "Multi-page website (Home, Profile, Registration) with a complete registration form covering text, email, password, date, gender radio buttons, program study dropdown, interest checkboxes, textarea, and photo upload.",
        challenge:
          "Building a clean and structured multi-page static website using pure HTML and custom CSS without any framework, with a form covering various input types.",
        solution:
          "Applied semantic HTML5 (header, nav, main, section, footer) and external CSS for consistent layout across pages, combined with diverse HTML5 input types for a thorough registration form."
      }
    },
    {
      id: "js-dom-learning",
      category: "frontend",
      theme: "preview-theme-rose",
      label: "JS & DOM Lab",
      metric: "Vanilla JS",
      tech: ["HTML5", "CSS3", "JavaScript ES6", "DOM API"],
      liveUrl: "https://github.com/fajrialgifari-stack",
      repoUrl: "https://github.com/fajrialgifari-stack",
      idLang: {
        categoryLabel: "Frontend · Tugas Pemrograman Web 1",
        title: "JavaScript & DOM Manipulation Lab",
        desc: "Kumpulan latihan JavaScript mencakup function, object, method, array, dan manipulasi DOM — termasuk studi kasus kalkulator nilai akhir mahasiswa dengan bobot absensi, tugas, UTS, dan UAS.",
        challenge:
          "Memahami konsep dasar pemrograman JavaScript seperti function expression, object dengan method, dan cara memanipulasi elemen HTML secara dinamis menggunakan DOM API.",
        solution:
          "Mempraktikkan berbagai paradigma JS: function biasa, function expression, object literal dengan method hitungnilaiakhir(), manipulasi style & innerHTML via getElementById, getElementsByTagName, querySelector, dan loop pada NodeList."
      },
      en: {
        categoryLabel: "Frontend · Web Programming 1 Assignment",
        title: "JavaScript & DOM Manipulation Lab",
        desc: "JavaScript exercise collection covering functions, objects, methods, arrays, and DOM manipulation — including a student final grade calculator with weighted attendance, assignment, midterm, and final exam scores.",
        challenge:
          "Understanding core JavaScript concepts such as function expressions, objects with methods, and dynamically manipulating HTML elements using the DOM API.",
        solution:
          "Practiced multiple JS paradigms: regular functions, function expressions, object literals with methods (e.g. hitungnilaiakhir()), and DOM manipulation via getElementById, getElementsByTagName, querySelector, and NodeList iteration."
      }
    }
  ];

  // =========================================================================
  // 3. State & Referensi DOM
  // =========================================================================
  let currentLang = localStorage.getItem("vazrull_lang") === "en" ? "en" : "id";
  let currentTheme = localStorage.getItem("vazrull_theme") === "light" ? "light" : "dark";
  let currentFilter = "all";
  let toastTimer = null;

  const projectsGrid = document.getElementById("projectsGrid");
  const langButtons = document.querySelectorAll(".lang-btn");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeToggleIcon = document.getElementById("themeToggleIcon");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const filterButtons = document.querySelectorAll(".filter-btn");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const contactForm = document.getElementById("contactForm");
  const toastEl = document.getElementById("toast");

  const modalEl = document.getElementById("projectModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalChallenge = document.getElementById("modalChallenge");
  const modalSolution = document.getElementById("modalSolution");
  const modalTech = document.getElementById("modalTech");
  const modalLiveLink = document.getElementById("modalLiveLink");
  const modalRepoLink = document.getElementById("modalRepoLink");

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
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  // =========================================================================
  // 5. Render Kartu Proyek (Bootstrap Grid + Glassmorphism)
  // =========================================================================
  function renderProjects() {
    if (!projectsGrid) return;
    projectsGrid.replaceChildren();

    const filtered = PROJECTS.filter(
      (item) => currentFilter === "all" || item.category === currentFilter
    );

    filtered.forEach((project, idx) => {
      const copy = currentLang === "en" ? project.en : project.idLang;

      const col = createEl("div", "col-md-6 col-lg-4");
      const card = createEl("article", "glass-card glow-card project-card reveal is-visible");
      card.style.setProperty("--delay", `${idx * 50}ms`);

      // Visual Header Mockup
      const preview = createEl("div", `project-preview ${project.theme}`);
      const mockup = createEl("div", "preview-mockup");
      const bar = createEl("div", "mockup-bar");
      bar.appendChild(createEl("span", "", project.label));
      bar.appendChild(createEl("span", "mockup-pill", project.metric));

      const lines = createEl("div", "mockup-lines");
      lines.appendChild(createEl("div", "mockup-line w-90"));
      lines.appendChild(createEl("div", "mockup-line w-75"));
      lines.appendChild(createEl("div", "mockup-line w-55"));

      mockup.appendChild(bar);
      mockup.appendChild(lines);
      preview.appendChild(mockup);

      // Card Body
      const body = createEl("div", "project-body");
      body.appendChild(createEl("span", "project-category", copy.categoryLabel));
      body.appendChild(createEl("h3", "project-title", copy.title));
      body.appendChild(createEl("p", "project-desc", copy.desc));

      const techWrap = createEl("div", "project-tech");
      project.tech.forEach((techName) => {
        techWrap.appendChild(createEl("span", "tech-pill", techName));
      });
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
  // 6. Ganti Bahasa (ID / EN)
  // =========================================================================
  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "id";
    localStorage.setItem("vazrull_lang", currentLang);
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) {
        el.textContent = t(key);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) {
        el.setAttribute("placeholder", t(key));
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    renderProjects();
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.lang;
      if (nextLang && nextLang !== currentLang) {
        applyLanguage(nextLang);
      }
    });
  });

  // =========================================================================
  // 7. Filter Proyek & Bootstrap Modal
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
    project.tech.forEach((item) => {
      modalTech.appendChild(createEl("span", "tech-pill", item));
    });

    modalLiveLink.href = project.liveUrl;
    modalRepoLink.href = project.repoUrl;

    if (window.bootstrap && window.bootstrap.Modal) {
      const bsModal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
      bsModal.show();
    }
  }

  // =========================================================================
  // 8. Navigasi Bootstrap, Scroll Active, Reveal & Glow
  // =========================================================================
  const navbarCollapseEl = document.getElementById("mainNavbar");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  // Tutup menu mobile otomatis setelah klik link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (
        navbarCollapseEl &&
        navbarCollapseEl.classList.contains("show") &&
        window.bootstrap &&
        window.bootstrap.Collapse
      ) {
        const collapseInstance = window.bootstrap.Collapse.getOrCreateInstance(navbarCollapseEl);
        collapseInstance.hide();
      }
    });
  });

  // Sorot link navigasi sesuai section yang terlihat
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // Animasi muncul saat scroll
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // Efek glow mengikuti kursor pada kartu kaca
  function bindCardGlow() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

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
  // 9. Salin Email & Validasi Formulir Kontak
  // =========================================================================
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = "fajrialgifaribackup@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(t("toast.copied"));
      } catch {
        showToast(t("toast.copyFail"));
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const subject = contactForm.subject.value.trim();
      const message = contactForm.message.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailValid || !subject || !message) {
        showToast(t("toast.formError"));
        return;
      }

      showToast(t("toast.formSuccess"));
      contactForm.reset();
    });
  }

  // =========================================================================
  // 10. Pengaturan Tema Terang / Gelap & Inisialisasi
  // =========================================================================
  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem("vazrull_theme", currentTheme);

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", currentTheme === "light" ? "#f2f8f4" : "#06110d");
    }

    if (themeToggleBtn) {
      const isLight = currentTheme === "light";
      themeToggleBtn.setAttribute("aria-pressed", String(isLight));
      themeToggleBtn.setAttribute(
        "title",
        isLight ? "Ganti ke Mode Gelap" : "Ganti ke Mode Terang"
      );
    }

    if (themeToggleIcon) {
      themeToggleIcon.className =
        currentTheme === "light" ? "bi bi-moon-stars-fill" : "bi bi-sun-fill";
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  applyTheme(currentTheme);
  applyLanguage(currentLang);
  bindCardGlow();
})();
