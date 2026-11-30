(function () {
  const site = window.SITE;
  const content = window.CONTENT;
  const languages = ["pt", "en"];
  const storageKey = "portfolio-lang";

  let lang = pickLanguage();
  let filter = "all";
  let lastFocus = null;

  function pickLanguage() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (languages.includes(fromUrl)) return fromUrl;

    try {
      const saved = localStorage.getItem(storageKey);
      if (languages.includes(saved)) return saved;
    } catch (error) {}

    const browser = (navigator.language || "pt").toLowerCase();
    return browser.startsWith("pt") ? "pt" : "en";
  }

  function text() {
    return content[lang];
  }

  function lookup(path) {
    return path.split(".").reduce((value, key) => (value ? value[key] : undefined), text());
  }

  function local(value) {
    if (value && typeof value === "object" && !Array.isArray(value)) return value[lang];
    return value;
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([key, value]) => {
      if (value === undefined || value === null || value === false) return;
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? "" : value);
    });
    [].concat(children || []).forEach((child) => {
      if (child === null || child === undefined || child === false) return;
      node.append(child instanceof Node ? child : document.createTextNode(child));
    });
    return node;
  }

  function arrow(direction, className) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", className || "arrow");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", direction === "left" ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "2");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.append(path);
    return svg;
  }

  function fill(id, nodes) {
    const target = document.getElementById(id);
    target.replaceChildren(...nodes);
  }

  function externalLink(href, label, className) {
    return el("a", { href, class: className, target: "_blank", rel: "noopener noreferrer" }, label);
  }

  function techIcon(name) {
    const slug = site.icons[name];
    if (!slug) return null;
    return el("span", { class: "chip__logo", "aria-hidden": "true" }, el("img", {
      src: `assets/icons/${slug}.svg`,
      alt: "",
      width: "14",
      height: "14",
      loading: "lazy"
    }));
  }

  function chips(list, className) {
    return el("ul", { class: className || "chips" }, list.map((item) =>
      el("li", { class: "chip" }, [techIcon(item), el("span", { text: item })])
    ));
  }

  function renderStatic() {
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = lookup(node.dataset.i18n);
      if (typeof value === "string") node.textContent = value;
    });

    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = text().meta.title;
    document.querySelector('meta[name="description"]').setAttribute("content", text().meta.description);

    document.querySelectorAll(".lang__btn").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });

    document.getElementById("project-filters").setAttribute("aria-label", text().projects.filtersLabel);

    const photo = document.getElementById("profile-photo");
    photo.src = site.photo;
    photo.alt = text().intro.photoAlt;

    const introCv = document.getElementById("intro-cv");
    introCv.href = site.resumes[lang];
    introCv.textContent = text().resume.download;

    document.getElementById("cv-pt").href = site.resumes.pt;
    document.getElementById("cv-en").href = site.resumes.en;

    const menuLabel = document.querySelector("#menu-btn .sr-only");
    const open = document.getElementById("menu-btn").getAttribute("aria-expanded") === "true";
    menuLabel.textContent = open ? text().nav.close : text().nav.menu;
  }

  function renderIntro() {
    const intro = text().intro;
    fill("intro-facts", intro.facts.map((fact) =>
      el("div", { class: "facts__row" }, [el("dt", { text: fact.label }), el("dd", { text: fact.value })])
    ));
    fill("intro-interests", intro.interests.map((item) => el("li", { text: item })));
  }

  function timelineItem(item) {
    return el("li", { class: "timeline__item" }, [
      el("p", { class: "timeline__period", text: item.period }),
      el("div", { class: "timeline__body" }, [
        el("h4", { class: "timeline__title", text: item.title }),
        el("p", { class: "timeline__place" }, [item.place, item.status ? el("span", { class: "badge", text: item.status }) : null]),
        item.note ? el("p", { class: "timeline__note", text: item.note }) : null,
        item.items ? el("ul", { class: "timeline__list" }, item.items.map((line) => el("li", { text: line }))) : null
      ])
    ]);
  }

  function renderResume() {
    const resume = text().resume;
    fill("resume-education", resume.education.map(timelineItem));
    fill("resume-experience", resume.experience.map(timelineItem));
    fill("resume-courses", resume.courses.map((course) =>
      el("li", { class: "courses__item" }, [
        el("p", { class: "courses__name", text: course.name }),
        el("p", { class: "courses__meta", text: `${course.place} · ${course.detail} · ${course.year}` })
      ])
    ));
    fill("resume-languages", resume.languages.map((item) =>
      el("li", {}, [el("span", { text: item.name }), el("span", { class: "languages__level", text: item.level })])
    ));
  }

  function codeBlock(code) {
    return el("div", { class: "code" }, [
      el("div", { class: "code__bar" }, [
        el("span", { class: "code__dot" }),
        el("span", { class: "code__dot" }),
        el("span", { class: "code__dot" }),
        el("span", { class: "code__file", text: code.file })
      ]),
      el("pre", { class: "code__body" }, el("code", { text: code.body }))
    ]);
  }

  function projectMedia(project) {
    if (project.images && project.images.length) {
      const image = project.images[0];
      return el("div", { class: "card__media" }, el("img", { src: image.src, alt: local(image.alt), loading: "lazy", width: "700", height: "438" }));
    }
    return el("div", { class: "card__media card__media--code" }, codeBlock(project.code));
  }

  function projectMeta(project) {
    const labels = text().projects;
    const parts = [labels.groupLabel[project.group]];
    if (project.partner) parts.push(local(project.partner));
    parts.push(local(project.period));
    return parts.join(" · ");
  }

  function renderProjects() {
    const labels = text().projects;
    const visible = site.projects.filter((project) => filter === "all" || project.group === filter);

    fill("projects-grid", visible.map((project) => {
      const info = labels.items[project.id];
      const shown = project.stack.slice(0, 4);
      const extra = project.stack.length - shown.length;
      if (extra > 0) shown.push(`+${extra}`);

      return el("article", { class: `card card--${project.group}` }, [
        projectMedia(project),
        el("div", { class: "card__body" }, [
          el("p", { class: "card__meta", text: projectMeta(project) }),
          el("h3", { class: "card__title", text: info.name }),
          el("p", { class: "card__summary", text: info.summary }),
          chips(shown),
          el("button", {
            type: "button",
            class: "card__open",
            "aria-haspopup": "dialog",
            onclick: (event) => openProject(project.id, event.currentTarget)
          }, [labels.details, arrow("right", "card__arrow")])
        ])
      ]);
    }));

    document.querySelectorAll(".filter").forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function gallery(project) {
    const labels = text().projects.labels;
    const images = project.images;
    let index = 0;

    const img = el("img", { src: images[0].src, alt: local(images[0].alt) });
    const caption = el("figcaption", { text: local(images[0].alt) });

    function show(next) {
      index = (next + images.length) % images.length;
      img.src = images[index].src;
      img.alt = local(images[index].alt);
      caption.textContent = local(images[index].alt);
    }

    const controls = images.length > 1
      ? el("div", { class: "gallery__controls" }, [
          el("button", { type: "button", class: "gallery__btn", "aria-label": labels.prev, onclick: () => show(index - 1) }, arrow("left")),
          el("button", { type: "button", class: "gallery__btn", "aria-label": labels.next, onclick: () => show(index + 1) }, arrow("right"))
        ])
      : null;

    return el("figure", { class: "gallery" }, [img, el("div", { class: "gallery__foot" }, [caption, controls])]);
  }

  function sprintTimeline(items, labels) {
    return el("section", { class: "skills-detail" }, [
      el("h3", { class: "detail__title", text: labels.timeline }),
      el("ol", { class: "sprints" }, items.map((item) =>
        el("li", { class: "sprints__item" }, [
          el("p", { class: "sprints__head" }, [
            el("span", { class: "sprints__name", text: item.sprint }),
            el("span", { class: "sprints__period", text: item.period })
          ]),
          el("dl", { class: "sprints__body" }, [
            el("div", {}, [el("dt", { text: labels.timelineDid }), el("dd", { text: item.did })]),
            el("div", {}, [el("dt", { text: labels.timelineHappened }), el("dd", { text: item.happened })]),
            el("div", {}, [el("dt", { text: labels.timelineResult }), el("dd", { text: item.result })])
          ])
        ])
      ))
    ]);
  }

  function detailBlock(title, body) {
    return el("section", { class: "detail" }, [el("h3", { class: "detail__title", text: title }), body]);
  }

  function bulletList(items) {
    return el("ul", { class: "detail__list" }, items.map((item) => el("li", { text: item })));
  }

  function openProject(id, trigger) {
    const project = site.projects.find((item) => item.id === id);
    const labels = text().projects.labels;
    const info = text().projects.items[id];
    const modal = document.getElementById("project-modal");

    const links = [];
    if (project.repo) links.push(externalLink(project.repo, labels.repo, "btn btn--primary"));
    if (project.repos) project.repos.forEach((repo) => links.push(externalLink(repo.url, `${labels.repo}: ${repo.label}`, "btn btn--ghost")));
    if (project.video) links.push(externalLink(project.video, labels.video, "btn btn--ghost"));

    fill("modal-content", [
      el("header", { class: "modal__head" }, [
        el("div", {}, [
          el("p", { class: "card__meta", text: projectMeta(project) }),
          el("h2", { class: "modal__title", id: "modal-title", text: info.name }),
          el("p", { class: "modal__summary", text: info.summary })
        ]),
        el("button", { type: "button", class: "modal__close", "aria-label": labels.close, onclick: closeProject, text: "×" })
      ]),
      project.images ? gallery(project) : codeBlock(project.code),
      el("div", { class: "modal__grid" }, [
        detailBlock(labels.role, el("p", { text: info.role })),
        detailBlock(labels.stack, chips(project.stack)),
        detailBlock(labels.problem, el("p", { text: info.problem })),
        detailBlock(labels.solution, el("p", { text: info.solution })),
        detailBlock(labels.method, el("p", { text: info.method })),
        detailBlock(labels.challenges, bulletList(info.challenges)),
        detailBlock(labels.results, bulletList(info.results))
      ]),
      el("section", { class: "skills-detail contribution" }, [
        el("h3", { class: "detail__title", text: labels.contribution }),
        el("p", { class: "contribution__text", text: info.contribution })
      ]),
      info.timeline ? sprintTimeline(info.timeline, labels) : null,
      el("section", { class: "skills-detail" }, [
        el("h3", { class: "detail__title", text: labels.softSkills }),
        el("ul", { class: "soft-list" }, info.softSkills.map((skill) =>
          el("li", { class: "soft-list__item" }, [
            el("p", { class: "soft-list__name", text: skill.name }),
            el("p", { class: "soft-list__why", text: skill.why })
          ])
        ))
      ]),
      el("section", { class: "skills-detail" }, [
        el("h3", { class: "detail__title", text: labels.hardSkills }),
        el("ul", { class: "hard-list" }, info.hardSkills.map((skill) =>
          el("li", { class: "hard-list__item" }, [
            el("p", { class: "hard-list__name", text: skill.name }),
            el("p", { class: "hard-list__detail", text: skill.detail })
          ])
        ))
      ]),
      el("div", { class: "modal__links" }, links)
    ]);

    lastFocus = trigger || lastFocus;
    modal.dataset.project = id;
    if (!modal.open) modal.showModal();
    document.body.classList.add("is-locked");
    modal.querySelector(".modal__close").focus();
  }

  function closeProject() {
    const modal = document.getElementById("project-modal");
    if (!modal.open) return;
    modal.close();
  }

  function renderSkills() {
    const skills = text().skills;
    fill("skills-hard", Object.keys(site.skills).map((group) =>
      el("div", { class: "skill-group" }, [
        el("p", { class: "skill-group__name", text: skills.groups[group] }),
        chips(site.skills[group])
      ])
    ));
    fill("skills-soft", skills.soft.map((item) =>
      el("li", { class: "soft__item" }, [
        el("p", { class: "soft__name", text: item.name }),
        el("p", { class: "soft__evidence", text: item.evidence })
      ])
    ));
  }

  function renderDocuments() {
    const docs = text().documents;
    const ordered = [...site.documents].sort((a, b) => b.date.localeCompare(a.date));
    fill("documents-list", ordered.map((doc) => {
      const info = docs.items[doc.id];
      return el("li", { class: "doc" }, [
        el("div", { class: "doc__tag" }, [el("span", { class: "badge", text: info.type }), el("span", { class: "doc__year", text: info.year })]),
        el("div", { class: "doc__body" }, [
          el("h3", { class: "doc__title", text: info.title }),
          el("p", { class: "doc__place", text: info.place }),
          el("p", { class: "doc__text", text: info.text })
        ]),
        externalLink(doc.url, docs.open, "doc__link")
      ]);
    }));
  }

  function renderCertificates() {
    const certs = text().certificates;
    fill("certificates-grid", site.certificates.map((cert) => {
      const info = certs.items[cert.id];
      const caption = el("div", { class: "cert__body" }, [
        el("h3", { class: "cert__name", text: info.name }),
        el("p", { class: "cert__meta", text: `${cert.issuer} · ${cert.year}` }),
        el("p", { class: "cert__action", text: cert.file ? certs.open : certs.noFile })
      ]);

      if (!cert.file) {
        return el("div", { class: "cert cert--empty" }, [
          el("div", { class: "cert__media cert__media--empty", "aria-hidden": "true" }, el("span", { text: cert.issuer })),
          caption
        ]);
      }

      return el("a", { class: "cert", href: cert.file, target: "_blank", rel: "noopener noreferrer" }, [
        el("div", { class: "cert__media" }, el("img", { src: cert.image, alt: `${info.name}, ${cert.issuer}`, loading: "lazy", width: "600", height: "400" })),
        caption
      ]);
    }));
  }

  function renderEvents() {
    fill("events-list", text().events.items.map((item) =>
      el("li", { class: "event" }, [
        el("div", { class: "event__meta" }, [el("span", { class: "badge", text: item.type }), el("span", { class: "event__date", text: item.date })]),
        el("h3", { class: "event__title", text: item.title }),
        el("p", { class: "event__text", text: item.text })
      ])
    ));
  }

  function renderContact() {
    const contact = text().contact;
    const rows = [
      { label: contact.email, value: site.email, href: `mailto:${site.email}`, external: false },
      { label: contact.phone, value: site.phone, nowrap: true, href: site.phoneHref, external: false },
      { label: contact.linkedin, value: site.links.linkedinLabel, href: site.links.linkedin, external: true },
      { label: contact.github, value: site.links.githubLabel, href: site.links.github, external: true }
    ];
    fill("contact-list", rows.map((row) =>
      el("li", {}, el("a", {
        class: "contact__link",
        href: row.href,
        target: row.external ? "_blank" : null,
        rel: row.external ? "noopener noreferrer" : null
      }, [
        el("span", { class: "contact__label", text: row.label }),
        el("span", { class: row.nowrap ? "contact__value contact__value--nowrap" : "contact__value", text: row.value }),
        arrow("right", "contact__arrow")
      ]))
    ));
  }

  function render() {
    renderStatic();
    renderIntro();
    renderResume();
    renderProjects();
    renderSkills();
    renderDocuments();
    renderCertificates();
    renderEvents();
    renderContact();

    const modal = document.getElementById("project-modal");
    if (modal.open && modal.dataset.project) openProject(modal.dataset.project, lastFocus);
  }

  function setLanguage(next) {
    if (!languages.includes(next) || next === lang) return;
    lang = next;
    try {
      localStorage.setItem(storageKey, lang);
    } catch (error) {}

    try {
      const url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    } catch (error) {}

    render();
  }

  function setupMenu() {
    const button = document.getElementById("menu-btn");
    const nav = document.getElementById("nav");

    function toggle(open) {
      button.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("is-locked", open);
      button.querySelector(".sr-only").textContent = open ? text().nav.close : text().nav.menu;
    }

    button.addEventListener("click", () => toggle(button.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) toggle(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) toggle(false);
    });
  }

  function setupActiveNav() {
    const links = [...document.querySelectorAll(".nav a")];
    const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle("is-current", link.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach((section) => observer.observe(section));
  }

  function setupHeaderShadow() {
    const header = document.querySelector(".header");
    const update = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function setupModal() {
    const modal = document.getElementById("project-modal");
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProject();
    });
    modal.addEventListener("close", () => {
      delete modal.dataset.project;
      document.body.classList.remove("is-locked");
      if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    });
  }

  document.querySelectorAll(".lang__btn").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });

  document.getElementById("project-filters").addEventListener("click", (event) => {
    const button = event.target.closest(".filter");
    if (!button) return;
    filter = button.dataset.filter;
    renderProjects();
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  setupMenu();
  setupModal();
  setupActiveNav();
  setupHeaderShadow();
  render();
})();
