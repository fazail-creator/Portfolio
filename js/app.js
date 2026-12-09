/**
 * Portfolio Interactivity, Smooth Back-to-Top, Live Previews & SVG Architecture Explorer
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Toast Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    requestAnimationFrame(() => toastEl.classList.add("is-visible"));

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
      setTimeout(() => {
        toastEl.hidden = true;
      }, 260);
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     2. Smooth Back-to-Top
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-scroll-top]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  });

  /* ------------------------------------------------------------------------
     3. Mobile Navigation
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById("mobileMenuToggle");
  const mobileNav = document.getElementById("mobileNav");

  function closeMobileNav() {
    if (!mobileToggle || !mobileNav) return;
    mobileToggle.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  }

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = mobileToggle.getAttribute("aria-expanded") === "true";
      mobileToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("click", (e) => {
      if (!mobileNav.hidden && !e.target.closest(".site-header")) {
        closeMobileNav();
      }
    });

    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth > 980 && !mobileNav.hidden) {
          closeMobileNav();
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     4. Live Preview 1: Team Code6 RBAC Role Switcher
     ------------------------------------------------------------------------ */
  const rbacRate = document.getElementById("rbacRateDisplay");
  const rbacStatus = document.getElementById("rbacStatusDisplay");
  const rbacButtons = document.querySelectorAll("[data-rbac-role]");

  rbacButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const role = btn.getAttribute("data-rbac-role");
      rbacButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      if (!rbacRate || !rbacStatus) return;

      if (role === "consultant") {
        rbacRate.textContent = "Protected by RBAC";
        rbacRate.classList.add("is-masked");
        rbacStatus.textContent = "Consultant role — client billing rates redacted by API.";
      } else {
        rbacRate.textContent = "€120 / hr";
        rbacRate.classList.remove("is-masked");
        rbacStatus.textContent = "Manager role — full budget and rate scope active.";
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Live Preview 2: CAREVIA Language & Text Scaling
     ------------------------------------------------------------------------ */
  const careviaLangBtns = document.querySelectorAll("[data-carevia-lang]");
  const careviaKicker = document.getElementById("careviaKicker");
  const careviaHeadline = document.getElementById("careviaHeadline");
  const careviaSub = document.getElementById("careviaSub");
  const careviaScaleBtn = document.getElementById("careviaScaleBtn");
  const careviaDemoCard = document.getElementById("careviaDemoCard");

  const CAREVIA_COPY = {
    en: {
      kicker: "DAILY FINANCIAL TRACK RECORD",
      headline: "Record today's business sales",
      sub: "Easy Read interface with Click-to-Voice audio guide and SMS flows for Deaf entrepreneurs."
    },
    dag: {
      kicker: "DAABII LIGIRI SABU",
      headline: "Sabimi zuŋɔ daabilim kohimma",
      sub: "Soli din niŋ alaha ni kukoli wuhirigu (Click-to-Voice) ni SMS shɛhira n-ti ban bi wumdi yɛltɔɣa."
    }
  };

  careviaLangBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-carevia-lang") || "en";
      const copy = CAREVIA_COPY[lang] || CAREVIA_COPY.en;

      careviaLangBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      if (careviaKicker) careviaKicker.textContent = copy.kicker;
      if (careviaHeadline) careviaHeadline.textContent = copy.headline;
      if (careviaSub) careviaSub.textContent = copy.sub;
    });
  });

  if (careviaScaleBtn && careviaDemoCard) {
    careviaScaleBtn.addEventListener("click", () => {
      const isScaled = careviaDemoCard.classList.toggle("is-scaled");
      careviaScaleBtn.setAttribute("aria-pressed", String(isScaled));
      careviaScaleBtn.textContent = isScaled ? "Scale: 200%" : "Scale: 100%";
    });
  }

  /* ------------------------------------------------------------------------
     6. Copy Email Buttons
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email") || DATA.profile.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch (err) {
        const temp = document.createElement("textarea");
        temp.value = email;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast(`Copied ${email}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Interactive Case-Study & SVG Architecture Drawer
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById("caseDrawer");
  const backdrop = document.getElementById("caseDrawerBackdrop");
  const drawerClose = document.getElementById("drawerClose");
  const drawerBody = document.getElementById("drawerBody");
  const drawerDiscussLink = document.getElementById("drawerDiscussLink");

  const els = {
    badge: document.getElementById("drawerBadge"),
    period: document.getElementById("drawerPeriod"),
    category: document.getElementById("drawerCategory"),
    title: document.getElementById("drawerTitle"),
    subtitle: document.getElementById("drawerSubtitle"),
    metrics: document.getElementById("drawerMetrics"),
    archCaption: document.getElementById("archCaption"),
    archSvg: document.getElementById("archSvg"),
    inspectorTag: document.getElementById("inspectorTag"),
    inspectorRole: document.getElementById("inspectorRole"),
    inspectorTitle: document.getElementById("inspectorTitle"),
    inspectorDetail: document.getElementById("inspectorDetail"),
    inspectorHighlights: document.getElementById("inspectorHighlights"),
    problem: document.getElementById("drawerProblem"),
    solution: document.getElementById("drawerSolution"),
    decisions: document.getElementById("drawerDecisions"),
    stack: document.getElementById("drawerStack"),
    liveLink: document.getElementById("drawerLiveLink"),
    githubLink: document.getElementById("drawerGithubLink")
  };

  let lastTrigger = null;
  let activeCase = null;

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  function getEdgePoints(fromNode, toNode) {
    const fx = fromNode.x + fromNode.w / 2;
    const fy = fromNode.y + fromNode.h / 2;
    const tx = toNode.x + toNode.w / 2;
    const ty = toNode.y + toNode.h / 2;
    const dx = tx - fx;
    const dy = ty - fy;

    let x1, y1, x2, y2;

    if (Math.abs(dx) >= Math.abs(dy)) {
      if (dx >= 0) {
        x1 = fromNode.x + fromNode.w;
        y1 = fy;
        x2 = toNode.x;
        y2 = ty;
      } else {
        x1 = fromNode.x;
        y1 = fy;
        x2 = toNode.x + toNode.w;
        y2 = ty;
      }
    } else {
      if (dy >= 0) {
        x1 = fx;
        y1 = fromNode.y + fromNode.h;
        x2 = tx;
        y2 = toNode.y;
      } else {
        x1 = fx;
        y1 = fromNode.y;
        x2 = tx;
        y2 = toNode.y + toNode.h;
      }
    }

    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;

    let d;
    if (Math.abs(x1 - x2) > 10 && Math.abs(y1 - y2) > 10) {
      d = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
    } else {
      d = `M ${x1} ${y1} L ${x2} ${y2}`;
    }

    return { d, labelX: midX, labelY: midY - 7 };
  }

  function renderInspector(node) {
    if (!node) return;
    els.inspectorTag.textContent = node.tag;
    els.inspectorRole.textContent = node.role;
    els.inspectorTitle.textContent = `${node.title} — ${node.sub}`;
    els.inspectorDetail.textContent = node.detail;

    els.inspectorHighlights.innerHTML = "";
    node.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      els.inspectorHighlights.appendChild(li);
    });
  }

  function selectArchitectureNode(nodeId) {
    if (!activeCase) return;
    const arch = activeCase.architecture;
    const targetNode = arch.nodes.find((n) => n.id === nodeId) || arch.nodes[0];

    els.archSvg.querySelectorAll(".arch-node").forEach((g) => {
      const isMatch = g.getAttribute("data-node-id") === targetNode.id;
      g.classList.toggle("is-active", isMatch);
      g.setAttribute("aria-pressed", String(isMatch));
    });

    els.archSvg.querySelectorAll(".arch-edge-path").forEach((path) => {
      const from = path.getAttribute("data-from");
      const to = path.getAttribute("data-to");
      const connected = from === targetNode.id || to === targetNode.id;
      path.classList.toggle("is-connected", connected);
      path.setAttribute(
        "marker-end",
        connected ? "url(#arrow-active)" : "url(#arrow-default)"
      );
    });

    renderInspector(targetNode);
  }

  function renderArchitectureDiagram(arch) {
    const svg = els.archSvg;
    svg.innerHTML = "";
    svg.setAttribute("viewBox", arch.viewBox);

    const defs = createSvgEl("defs");

    const markerDefault = createSvgEl("marker", {
      id: "arrow-default",
      viewBox: "0 0 10 10",
      refX: "8.5",
      refY: "5",
      markerWidth: "6",
      markerHeight: "6",
      orient: "auto-start-reverse"
    });
    markerDefault.appendChild(
      createSvgEl("path", { d: "M 0 1.5 L 10 5 L 0 8.5 z", fill: "#ffffff", opacity: "0.3" })
    );

    const markerActive = createSvgEl("marker", {
      id: "arrow-active",
      viewBox: "0 0 10 10",
      refX: "8.5",
      refY: "5",
      markerWidth: "6.5",
      markerHeight: "6.5",
      orient: "auto-start-reverse"
    });
    markerActive.appendChild(
      createSvgEl("path", { d: "M 0 1.5 L 10 5 L 0 8.5 z", fill: "#c6eb24" })
    );

    defs.appendChild(markerDefault);
    defs.appendChild(markerActive);
    svg.appendChild(defs);

    const nodeMap = new Map(arch.nodes.map((n) => [n.id, n]));

    const edgeGroup = createSvgEl("g", { class: "arch-edges" });
    arch.edges.forEach((edge) => {
      const fromNode = nodeMap.get(edge.from);
      const toNode = nodeMap.get(edge.to);
      if (!fromNode || !toNode) return;

      const { d, labelX, labelY } = getEdgePoints(fromNode, toNode);
      edgeGroup.appendChild(
        createSvgEl("path", {
          d,
          class: "arch-edge-path",
          "data-from": edge.from,
          "data-to": edge.to,
          "marker-end": "url(#arrow-default)"
        })
      );

      if (edge.label) {
        const pillW = Math.max(edge.label.length * 6.1 + 14, 56);
        const pillH = 18;
        edgeGroup.appendChild(
          createSvgEl("rect", {
            x: labelX - pillW / 2,
            y: labelY - 12,
            width: pillW,
            height: pillH,
            rx: 4,
            class: "arch-edge-pill"
          })
        );

        const text = createSvgEl("text", {
          x: labelX,
          y: labelY,
          class: "arch-edge-label"
        });
        text.textContent = edge.label;
        edgeGroup.appendChild(text);
      }
    });
    svg.appendChild(edgeGroup);

    const nodesGroup = createSvgEl("g", { class: "arch-nodes" });
    arch.nodes.forEach((node) => {
      const g = createSvgEl("g", {
        class: "arch-node",
        tabindex: "0",
        role: "button",
        "aria-label": `Inspect ${node.title}: ${node.sub}`,
        "aria-pressed": "false",
        "data-node-id": node.id
      });

      g.appendChild(
        createSvgEl("rect", {
          x: node.x,
          y: node.y,
          width: node.w,
          height: node.h,
          class: "arch-node-rect"
        })
      );

      const tag = createSvgEl("text", { x: node.x + 14, y: node.y + 21, class: "arch-node-tag" });
      tag.textContent = node.tag;

      const title = createSvgEl("text", { x: node.x + 14, y: node.y + 42, class: "arch-node-title" });
      title.textContent = node.title;

      const sub = createSvgEl("text", { x: node.x + 14, y: node.y + 60, class: "arch-node-sub" });
      sub.textContent = node.sub;

      g.appendChild(tag);
      g.appendChild(title);
      g.appendChild(sub);

      g.addEventListener("click", () => selectArchitectureNode(node.id));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectArchitectureNode(node.id);
        }
      });

      nodesGroup.appendChild(g);
    });
    svg.appendChild(nodesGroup);

    const defaultNode =
      arch.nodes.find((n) => n.id === "rbac" || n.id === "a11y" || n.id === "iam") ||
      arch.nodes[0];
    selectArchitectureNode(defaultNode.id);
  }

  function openCaseDrawer(caseId, triggerEl) {
    const study = DATA.caseStudies[caseId];
    if (!study || !drawer || !backdrop) return;

    activeCase = study;
    lastTrigger = triggerEl || document.activeElement;

    els.badge.textContent = study.badge;
    els.period.textContent = study.period;
    els.category.textContent = study.category;
    els.title.textContent = study.title;
    els.subtitle.textContent = study.subtitle;
    els.archCaption.textContent = study.architecture.caption;
    els.problem.textContent = study.problem;
    els.solution.textContent = study.solution;

    els.metrics.innerHTML = "";
    study.metrics.forEach((m) => {
      const card = document.createElement("div");
      card.className = "drawer-metric-card";
      card.innerHTML = `<dt>${m.label}</dt><dd>${m.value}</dd>`;
      els.metrics.appendChild(card);
    });

    els.decisions.innerHTML = "";
    study.decisions.forEach((d) => {
      const card = document.createElement("article");
      card.className = "decision-card";
      card.innerHTML = `<h4>${d.title}</h4><p>${d.body}</p>`;
      els.decisions.appendChild(card);
    });

    els.stack.innerHTML = "";
    study.stack.forEach((tech) => {
      const li = document.createElement("li");
      li.textContent = tech;
      els.stack.appendChild(li);
    });

    if (els.liveLink) {
      if (study.links.live) {
        els.liveLink.href = study.links.live;
        els.liveLink.textContent = `${(study.links.liveLabel || "Launch Live App").toUpperCase()} ↗`;
        els.liveLink.hidden = false;
        els.githubLink.className = "btn-olive btn-sm";
      } else {
        els.liveLink.hidden = true;
        els.githubLink.className = "btn-lime btn-sm";
      }
    }

    els.githubLink.href = study.links.github;
    els.githubLink.textContent = `${study.links.githubLabel.toUpperCase()} ↗`;

    renderArchitectureDiagram(study.architecture);

    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.classList.add("drawer-open");

    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
    });

    drawerBody.scrollTop = 0;
    drawerClose.focus();
  }

  function closeCaseDrawer() {
    if (!drawer || !backdrop || drawer.hidden) return;
    backdrop.classList.remove("is-open");
    drawer.classList.remove("is-open");
    document.body.classList.remove("drawer-open");

    setTimeout(() => {
      backdrop.hidden = true;
      drawer.hidden = true;
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }, 280);
  }

  document.querySelectorAll("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCaseDrawer(btn.getAttribute("data-open-case"), btn);
    });
  });

  if (drawerClose) drawerClose.addEventListener("click", closeCaseDrawer);
  if (backdrop) backdrop.addEventListener("click", closeCaseDrawer);
  if (drawerDiscussLink) drawerDiscussLink.addEventListener("click", closeCaseDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (drawer && !drawer.hidden) closeCaseDrawer();
      closeMobileNav();
    }
  });

  /* ------------------------------------------------------------------------
     8. Scroll Reveal & Active Nav Dot Tracking
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));
  const trackedSections = ["services", "projects", "experience", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveNav(href) {
    navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === href));
  }

  function updateActiveNavOnScroll() {
    if (window.scrollY < 180) {
      setActiveNav("#top");
      return;
    }
    const triggerY = window.scrollY + window.innerHeight * 0.35;
    let activeHref = "#top";
    trackedSections.forEach((sec) => {
      if (sec.offsetTop <= triggerY) {
        activeHref = `#${sec.id}`;
      }
    });
    setActiveNav(activeHref);
  }

  window.addEventListener("scroll", updateActiveNavOnScroll, { passive: true });
  updateActiveNavOnScroll();

  /* ------------------------------------------------------------------------
     9. Contact Form Handler
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const topic = document.getElementById("inquiryType").value;
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Please complete your name, email, and message.";
        showToast("Please complete all required fields");
        return;
      }

      const subject = encodeURIComponent(`[Portfolio · ${topic}] Message from ${name}`);
      const body = encodeURIComponent(
        `Hi Osuman,\n\n${message}\n\n---\nFrom: ${name}\nReply Email: ${email}\nTopic: ${topic}`
      );

      window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
      formStatus.textContent = "Opening your mail client with your drafted message.";
      showToast("Email draft ready");
    });
  }
})();
