// Логика сайта: главная, страница проекта, плеер Vimeo / VK, анимации.
(function () {
  document.documentElement.classList.add("js");

  const { t, pick } = I18N;
  const canHover = window.matchMedia("(hover: hover)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasIO = "IntersectionObserver" in window;

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
    );
  }

  // ---------- Появление при прокрутке ----------
  const revealObserver = hasIO
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.12 }
      )
    : null;

  function observeReveal(root) {
    root.querySelectorAll(".reveal:not(.is-in)").forEach((el) => {
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add("is-in");
    });
  }

  // ---------- Превью-лупы в сетке ----------
  // На компьютере играют при наведении, на телефоне — когда карточка на экране.
  const previewObserver = hasIO
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.play().catch(() => {});
            else entry.target.pause();
          });
        },
        { threshold: 0.6 }
      )
    : null;

  function setupPreviews(root) {
    root.querySelectorAll("video[data-preview]").forEach((video) => {
      if (canHover) {
        const card = video.closest(".card");
        card.addEventListener("mouseenter", () => video.play().catch(() => {}));
        card.addEventListener("mouseleave", () => video.pause());
      } else if (previewObserver && !reduceMotion) {
        previewObserver.observe(video);
      }
    });
  }

  // ---------- Плеер: Vimeo или VK Видео ----------
  const SOURCE_KEY = "videoSource";
  const SOURCES = { vimeo: "Vimeo", vk: "VK Video" };

  function savedSource() {
    try {
      return localStorage.getItem(SOURCE_KEY) || "vimeo";
    } catch (e) {
      return "vimeo";
    }
  }

  function embedUrl(source, video, autoplay) {
    if (source === "vimeo") {
      return `https://player.vimeo.com/video/${encodeURIComponent(video.vimeo)}?autoplay=${autoplay ? 1 : 0}&title=0&byline=0&portrait=0&dnt=1`;
    }
    return `https://vkvideo.ru/video_ext.php?oid=${encodeURIComponent(video.vk.oid)}&id=${encodeURIComponent(video.vk.id)}&hd=2${autoplay ? "&autoplay=1" : ""}`;
  }

  function renderPlayer(el, video, autoplay) {
    const available = Object.keys(SOURCES).filter((s) => (s === "vimeo" ? video.vimeo : video.vk));
    const source = available.includes(savedSource()) ? savedSource() : available[0];

    if (!source) {
      el.innerHTML = `<div class="player__frame"><div class="player__empty" data-i18n="player.soon">${esc(t("player.soon"))}</div></div>`;
      return;
    }

    // Пока не нажали ▶, показываем лёгкую обложку: сам плеер весит ~1 МБ и грузится только по клику
    const inner = autoplay
      ? `<iframe src="${embedUrl(source, video, true)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Video"></iframe>`
      : `<button type="button" class="player__facade" style="--ph:${esc(video.color || "#121212")}" aria-label="${esc(t("player.play"))}">
           ${video.poster ? `<img src="${esc(video.poster)}" alt="" decoding="async">` : ""}
           <span class="player__play" aria-hidden="true"></span>
         </button>`;
    el.innerHTML = `<div class="player__frame">${inner}</div>`;
    if (!autoplay) {
      el.querySelector(".player__facade").addEventListener("click", () => renderPlayer(el, video, true));
    }

    if (available.length < 2) return;

    const bar = document.createElement("div");
    bar.className = "player__bar";
    bar.innerHTML =
      `<span data-i18n="player.hint">${esc(t("player.hint"))}</span>` +
      available
        .map(
          (s) =>
            `<button type="button" class="player__src${s === source ? " is-active" : ""}" data-source="${s}">${SOURCES[s]}</button>`
        )
        .join("");
    bar.addEventListener("click", (event) => {
      const button = event.target.closest("[data-source]");
      if (!button || button.dataset.source === source) return;
      try {
        localStorage.setItem(SOURCE_KEY, button.dataset.source);
      } catch (e) {}
      renderPlayer(el, video, autoplay);
    });
    el.append(bar);
  }

  // ---------- Окно с шоурилом ----------
  function initModal() {
    const modal = document.getElementById("reel-modal");
    if (!modal) return null;
    const player = modal.querySelector(".player");
    let returnFocus = null;

    function close() {
      modal.hidden = true;
      player.innerHTML = "";
      document.body.classList.remove("no-scroll");
      if (returnFocus) returnFocus.focus();
    }

    modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close]")) close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) close();
    });

    return function open(video) {
      returnFocus = document.activeElement;
      renderPlayer(player, video, true);
      modal.hidden = false;
      document.body.classList.add("no-scroll");
      modal.querySelector(".modal__close").focus();
    };
  }

  // ---------- Шапка ----------
  function initHeader() {
    const header = document.querySelector(".header");
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    document.querySelector("[data-lang-toggle]").addEventListener("click", () => I18N.toggle());

    const menuButton = document.querySelector("[data-menu-toggle]");
    function setMenu(open) {
      header.classList.toggle("menu-open", open);
      menuButton.setAttribute("aria-expanded", open);
      menuButton.dataset.i18n = open ? "nav.close" : "nav.menu";
      menuButton.textContent = t(menuButton.dataset.i18n);
    }
    menuButton.addEventListener("click", () => setMenu(!header.classList.contains("menu-open")));
    header.querySelectorAll(".nav a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  }

  // ---------- Главная ----------
  function cardMedia(project, index) {
    if (project.preview) {
      const poster = project.poster ? ` poster="${esc(project.poster)}"` : "";
      // preload="none": ролик начинает качаться только когда его запускают
      return `<video data-preview muted loop playsinline preload="none"${poster}><source src="${esc(project.preview)}" type="video/mp4"></video>`;
    }
    if (project.poster) return `<img src="${esc(project.poster)}" alt="" loading="lazy" decoding="async">`;
    return `<div class="ph" style="--ph:${esc(project.color || "#E6E3DD")}"><span>${String(index + 1).padStart(2, "0")}</span></div>`;
  }

  function renderGrid(alreadyShown) {
    const grid = document.getElementById("grid");
    if (previewObserver) previewObserver.disconnect();
    grid.innerHTML = PROJECTS.map(
      (p, i) => `
      <a class="card reveal${alreadyShown ? " is-in" : ""}" href="project.html?id=${encodeURIComponent(p.id)}" style="--d:${(i % 2) * 90}ms">
        <div class="card__media">${cardMedia(p, i)}</div>
        <div class="card__caption">
          <h3 class="card__title">${esc(pick(p.title))}</h3>
          <span class="card__meta">${esc(pick(p.category))} · ${esc(p.year)}</span>
        </div>
      </a>`
    ).join("");
    document.getElementById("work-count").textContent = `(${String(PROJECTS.length).padStart(2, "0")})`;
    setupPreviews(grid);
    observeReveal(grid);
  }

  function renderHero() {
    const screen = document.getElementById("hero-screen");
    const reel = SITE.showreel;
    if (reel.loop) {
      const poster = reel.poster ? ` poster="${esc(reel.poster)}"` : "";
      screen.innerHTML = `<video src="${esc(reel.loop)}"${poster} muted loop playsinline${reduceMotion ? "" : " autoplay"}></video>`;
    } else {
      screen.innerHTML = `
        <span class="hero__placeholder" aria-hidden="true">
          <span class="blob blob--1"></span><span class="blob blob--2"></span><span class="blob blob--3"></span>
        </span>
        <span class="hero__soon" data-i18n="hero.soon">${esc(t("hero.soon"))}</span>`;
    }

    // Когда первый экран прокручен — останавливаем анимацию и луп, чтобы не грузить процессор
    if (!hasIO) return;
    new IntersectionObserver(([entry]) => {
      screen.classList.toggle("is-paused", !entry.isIntersecting);
      const video = screen.querySelector("video");
      if (!video || reduceMotion) return;
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }).observe(screen);
  }

  function renderAbout() {
    const photo = document.getElementById("about-photo");
    photo.innerHTML = SITE.photo
      ? `<img src="${esc(SITE.photo)}" alt="${esc(pick(SITE.name))}" loading="lazy">`
      : `<span data-i18n="about.photo">${esc(t("about.photo"))}</span>`;
    document.getElementById("software").innerHTML = SITE.software.map((s) => `<li>${esc(s)}</li>`).join("");
    document.getElementById("clients").innerHTML = SITE.clients.map((c) => `<li>${esc(pick(c))}</li>`).join("");
  }

  function renderContact() {
    const email = document.getElementById("email");
    email.href = `mailto:${SITE.email}`;
    email.textContent = SITE.email;
    document.getElementById("socials").innerHTML = SITE.socials
      .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`)
      .join("");
  }

  function renderHomeTitle() {
    document.title = `${pick(SITE.name)} — ${I18N.lang === "ru" ? "моушен-дизайн" : "motion design"}`;
  }

  function initHome(openModal) {
    if (!document.getElementById("grid")) return;
    renderHomeTitle();
    renderHero();
    renderGrid(false);
    renderAbout();
    renderContact();
    document.querySelectorAll("[data-open-reel]").forEach((button) =>
      button.addEventListener("click", () => openModal(SITE.showreel))
    );
    window.addEventListener("langchange", () => {
      renderHomeTitle();
      renderGrid(true);
      renderAbout();
    });
  }

  // ---------- Страница проекта ----------
  function initProject() {
    const root = document.getElementById("project");
    if (!root) return;

    const id = new URLSearchParams(location.search).get("id");
    const index = PROJECTS.findIndex((p) => p.id === id);

    if (index === -1) {
      root.innerHTML = `
        <a class="back" href="index.html#work" data-i18n="project.back">${esc(t("project.back"))}</a>
        <h1 class="project__title" data-i18n="project.notFound">${esc(t("project.notFound"))}</h1>`;
      return;
    }

    const p = PROJECTS[index];
    const next = PROJECTS[(index + 1) % PROJECTS.length];

    function render() {
      document.title = `${pick(p.title)} — ${pick(SITE.name)}`;
      document.getElementById("p-title").textContent = pick(p.title);

      document.getElementById("p-meta").innerHTML = [
        ["project.client", pick(p.client)],
        ["project.year", p.year],
        ["project.category", pick(p.category)],
      ]
        .filter(([, value]) => value)
        .map(([key, value]) => `<div><dt>${esc(t(key))}</dt><dd>${esc(value)}</dd></div>`)
        .join("");

      document.getElementById("p-task").textContent = pick(p.task);

      document.getElementById("p-credits").innerHTML = (p.credits || [])
        .map((c) => `<div><dt>${esc(pick(c.role))}</dt><dd>${esc(pick(c.name))}</dd></div>`)
        .join("");

      document.getElementById("p-frames").innerHTML = p.frames.length
        ? p.frames.map((src) => `<img src="${esc(src)}" alt="" loading="lazy" decoding="async">`).join("")
        : `<div class="frame-ph" style="--ph:${esc(p.color)}">${esc(t("project.framesSoon"))}</div>` +
          `<div class="frame-ph" style="--ph:${esc(p.color)}"></div>`;

      const nextLink = document.getElementById("p-next");
      nextLink.href = `project.html?id=${encodeURIComponent(next.id)}`;
      nextLink.querySelector("strong").textContent = pick(next.title);
    }

    renderPlayer(document.getElementById("p-player"), p, false);
    render();
    observeReveal(root);
    window.addEventListener("langchange", render);
  }

  // ---------- Запуск ----------
  I18N.apply();
  initHeader();
  initHome(initModal());
  initProject();
  observeReveal(document);
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
