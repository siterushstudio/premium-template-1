(function () {
  "use strict";

  const cfg = window.SITE_CONFIG;
  if (!cfg) {
    console.error("SITE_CONFIG missing. Load config.js before script.js.");
    return;
  }

  function escapeHtml(text) {
    if (text == null) return "";
    const d = document.createElement("div");
    d.textContent = String(text);
    return d.innerHTML;
  }

  function cleanTel(phone) {
    return String(phone).replace(/[^\d+]/g, "");
  }

  function buildNav() {
    const nav = document.getElementById("nav");
    const links = cfg.nav?.links || [];

    nav.innerHTML = `
      <div class="nav__inner">
        <a class="nav__brand" href="#hero">${escapeHtml(cfg.businessName)}</a>
        <button type="button" class="nav__toggle" id="nav-toggle" aria-expanded="false" aria-label="Open menu">
          <span></span><span></span><span></span>
        </button>
        <ul class="nav__panel" id="nav-panel">
          ${links
            .map(
              (l) =>
                `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`
            )
            .join("")}
          <li class="nav__cta-wrap"><a class="nav__cta" href="#contact">${escapeHtml(
            cfg.hero.primaryCta
          )}</a></li>
        </ul>
      </div>`;

    const toggle = document.getElementById("nav-toggle");
    const panel = document.getElementById("nav-panel");

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("nav--open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    panel.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("nav--open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  function buildHero() {
    const hero = document.getElementById("hero");
    const h = cfg.hero;

    hero.innerHTML = `
      <div class="hero__content">
        <p class="hero__eyebrow">${escapeHtml(cfg.businessName)}</p>
        <h1 class="hero__title">${escapeHtml(h.heading)}</h1>
        <p class="hero__subtitle">${escapeHtml(h.subheading)}</p>
        <div class="hero__actions">
          <a class="btn btn--primary" href="${escapeHtml(h.primaryCtaHref)}">${escapeHtml(
      h.primaryCta
    )}</a>
          <a class="btn btn--ghost" href="${escapeHtml(h.secondaryCtaHref)}">${escapeHtml(
      h.secondaryCta
    )}</a>
        </div>
      </div>
      <div class="hero__visual" id="hero-visual" role="img" aria-label="Hero visual"></div>
      <div class="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <div class="hero__scroll-icon"></div>
      </div>`;

    const visual = document.getElementById("hero-visual");
    const mq = window.matchMedia("(max-width: 900px)");
    function applyHeroBg() {
      const u = mq.matches ? h.heroMobile : h.heroDesktop;
      visual.style.backgroundImage = `url('${u.replace(/'/g, "\\'")}')`;
    }
    applyHeroBg();
    mq.addEventListener("change", applyHeroBg);
  }

  function buildServices() {
    const el = document.getElementById("services");
    const intro = cfg.sectionCopy?.services || {};
    const cards = (cfg.services || [])
      .map(
        (s) => `
      <article class="service-card reveal">
        <div class="service-card__icon" aria-hidden="true">${escapeHtml(s.icon || "✦")}</div>
        <h3 class="service-card__title">${escapeHtml(s.title)}</h3>
        <p class="service-card__text">${escapeHtml(s.description)}</p>
      </article>`
      )
      .join("");

    el.innerHTML = `
      <div class="section__inner">
        <header class="section__head reveal">
          <p class="section__label" id="services-title">${escapeHtml(intro.label || "")}</p>
          <h2 class="section__title">${escapeHtml(intro.title || "")}</h2>
          <p class="section__desc">${escapeHtml(intro.description || "")}</p>
        </header>
        <div class="services__grid">${cards}</div>
      </div>`;
  }

  function buildAbout() {
    const a = cfg.about;
    const title = cfg.sectionCopy?.about?.title || "";
    const el = document.getElementById("about");
    el.innerHTML = `
      <div class="section__inner">
        <div class="about-split">
          <div class="about-split__text reveal">
            <p class="section__label" id="about-title">${escapeHtml(a.lead)}</p>
            <h2 class="section__title">${escapeHtml(title)}</h2>
            <p class="about-split__copy">${escapeHtml(a.text)}</p>
          </div>
          <div class="about-split__media reveal">
            <img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.imageAlt)}" width="800" height="600" loading="lazy" />
          </div>
        </div>
      </div>`;
  }

  function buildAboutSecondary() {
    const a = cfg.aboutSecondary;
    const title = cfg.sectionCopy?.aboutSecondary?.title || "";
    const el = document.getElementById("about-secondary");
    el.innerHTML = `
      <div class="section__inner">
        <div class="about-split">
          <div class="about-split__text reveal">
            <p class="section__label" id="about-secondary-title">${escapeHtml(a.lead)}</p>
            <h2 class="section__title">${escapeHtml(title)}</h2>
            <p class="about-split__copy">${escapeHtml(a.text)}</p>
          </div>
          <div class="about-split__media reveal">
            <img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.imageAlt)}" width="800" height="600" loading="lazy" />
          </div>
        </div>
      </div>`;
  }

  function buildGallery() {
    const el = document.getElementById("gallery");
    const intro = cfg.sectionCopy?.gallery || {};
    const items = (cfg.gallery || [])
      .map(
        (g, i) => `
      <button type="button" class="gallery__item reveal" data-gallery-index="${i}" aria-label="Open ${escapeHtml(
          g.caption || "image"
        )}">
        <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption || "")}" width="600" height="600" loading="lazy" />
        <span class="gallery__caption">${escapeHtml(g.caption || "")}</span>
      </button>`
      )
      .join("");

    el.innerHTML = `
      <div class="section__inner">
        <header class="section__head reveal">
          <p class="section__label" id="gallery-title">${escapeHtml(intro.label || "")}</p>
          <h2 class="section__title">${escapeHtml(intro.title || "")}</h2>
          <p class="section__desc">${escapeHtml(intro.description || "")}</p>
        </header>
        <div class="gallery__grid">${items}</div>
      </div>`;
  }

  function buildTestimonials() {
    const el = document.getElementById("testimonials");
    const intro = cfg.sectionCopy?.testimonials || {};
    const cards = (cfg.testimonials || [])
      .map(
        (t) => `
      <blockquote class="testimonial reveal">
        <p class="testimonial__quote">${escapeHtml(t.quote)}</p>
        <footer>
          <p class="testimonial__name">${escapeHtml(t.name)}</p>
          <p class="testimonial__role">${escapeHtml(t.role)}</p>
        </footer>
      </blockquote>`
      )
      .join("");

    el.innerHTML = `
      <div class="section__inner">
        <header class="section__head reveal">
          <p class="section__label" id="testimonials-title">${escapeHtml(intro.label || "")}</p>
          <h2 class="section__title">${escapeHtml(intro.title || "")}</h2>
          <p class="section__desc">${escapeHtml(intro.description || "")}</p>
        </header>
        <div class="testimonials__grid">${cards}</div>
      </div>`;
  }

  function buildCta() {
    const c = cfg.cta;
    const el = document.getElementById("cta");
    el.innerHTML = `
      <div class="cta__inner reveal">
        <h2 class="cta__title" id="cta-title">${escapeHtml(c.heading)}</h2>
        <p class="cta__sub">${escapeHtml(c.subtext)}</p>
        <a class="btn btn--on-gradient" href="${escapeHtml(c.buttonHref)}">${escapeHtml(
      c.buttonText
    )}</a>
      </div>`;
  }

  function buildContact() {
    const c = cfg.contact;
    const contactTitle = cfg.sectionCopy?.contact?.title || "";
    const tel = cleanTel(cfg.phone);
    const el = document.getElementById("contact");
    el.innerHTML = `
      <div class="section__inner">
        <header class="section__head section__head--left reveal">
          <p class="section__label" id="contact-title">${escapeHtml(c.heading)}</p>
          <h2 class="section__title">${escapeHtml(contactTitle)}</h2>
          <p class="section__desc">${escapeHtml(c.subheading)}</p>
        </header>
        <div class="contact__layout">
          <div class="contact__info-block reveal">
            <div class="contact__item">
              <p class="contact__item-label">Phone</p>
              <p class="contact__item-value"><a href="tel:${escapeHtml(tel)}">${escapeHtml(
      cfg.phone
    )}</a></p>
            </div>
            <div class="contact__item">
              <p class="contact__item-label">Address</p>
              <p class="contact__item-value">${escapeHtml(cfg.address)}</p>
            </div>
            <div class="contact__item">
              <p class="contact__item-label">Hours</p>
              <p class="contact__item-value">${escapeHtml(cfg.timing)}</p>
            </div>
          </div>
          <form class="contact__form reveal" id="contact-form" action="#" method="post">
            <div class="contact__field">
              <label for="cf-name">${escapeHtml(c.labels.name)}</label>
              <input id="cf-name" name="name" type="text" autocomplete="name" required />
            </div>
            <div class="contact__field">
              <label for="cf-email">${escapeHtml(c.labels.email)}</label>
              <input id="cf-email" name="email" type="email" autocomplete="email" required />
            </div>
            <div class="contact__field">
              <label for="cf-msg">${escapeHtml(c.labels.message)}</label>
              <textarea id="cf-msg" name="message" required></textarea>
            </div>
            <button type="submit" class="btn btn--primary contact__submit">${escapeHtml(
              c.formSubmitLabel
            )}</button>
          </form>
        </div>
      </div>`;

    document.getElementById("contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const body = `Name: ${fd.get("name")}\nEmail: ${fd.get("email")}\n\n${fd.get("message")}`;
      const subject = encodeURIComponent(`Inquiry via ${cfg.businessName}`);
      const email = (cfg.contactEmail || "").trim();
      if (email) {
        window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(body)}`;
      } else {
        window.alert(
          "Add your email to contactEmail in config.js to enable the contact form, or reach us by phone / WhatsApp."
        );
      }
    });
  }

  function buildFooter() {
    const f = cfg.footer;
    const year = new Date().getFullYear();
    const note = (f.note || "")
      .replace("{year}", String(year))
      .replace("{name}", cfg.businessName);
    const el = document.getElementById("footer");
    el.innerHTML = `
      <div class="footer__inner">
        <div>
          <p class="footer__brand">${escapeHtml(cfg.businessName)}</p>
          <p class="footer__tagline">${escapeHtml(cfg.tagline)}</p>
        </div>
        <ul class="footer__nav">
          ${(f.nav || [])
            .map(
              (n) =>
                `<li><a href="${escapeHtml(n.href)}">${escapeHtml(n.label)}</a></li>`
            )
            .join("")}
        </ul>
        <p class="footer__bottom">${escapeHtml(note)}</p>
      </div>`;
  }

  function buildFloat() {
    const fl = cfg.floating || {};
    const wrap = document.getElementById("float-actions");
    const wa = cfg.whatsapp || "";
    const msg = encodeURIComponent(fl.whatsappMessage || "");
    const waHref = wa ? `https://wa.me/${wa.replace(/\D/g, "")}?text=${msg}` : "#";
    const tel = cleanTel(cfg.phone);

    const parts = [];
    if (fl.showCall !== false) {
      parts.push(`
        <a class="float-btn float-btn--call" href="tel:${escapeHtml(tel)}" aria-label="${escapeHtml(
        fl.callLabel || "Call"
      )}">
          <span aria-hidden="true">📞</span>
          <span class="label">${escapeHtml(fl.callLabel || "Call")}</span>
        </a>`);
    }
    parts.push(`
      <a class="float-btn float-btn--wa" href="${escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(
      fl.whatsappLabel || "WhatsApp"
    )}">
        <span aria-hidden="true">💬</span>
        <span class="label">${escapeHtml(fl.whatsappLabel || "WhatsApp")}</span>
      </a>`);

    wrap.innerHTML = parts.join("");
  }

  function initNavbarScroll() {
    const nav = document.getElementById("nav");
    const onScroll = () => {
      if (window.scrollY > 24) nav.classList.add("nav--solid");
      else nav.classList.remove("nav--solid");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initLightbox() {
    const root = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const gallery = cfg.gallery || [];

    function open(i) {
      const item = gallery[i];
      if (!item) return;
      img.src = item.src;
      img.alt = item.caption || "";
      cap.textContent = item.caption || "";
      root.hidden = false;
      requestAnimationFrame(() => root.classList.add("lightbox--open"));
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function close() {
      root.classList.remove("lightbox--open");
      document.body.style.overflow = "";
      setTimeout(() => {
        root.hidden = true;
        img.src = "";
      }, 350);
    }

    document.getElementById("gallery").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gallery-index]");
      if (!btn) return;
      open(Number(btn.getAttribute("data-gallery-index"), 10));
    });

    closeBtn.addEventListener("click", close);
    root.addEventListener("click", (e) => {
      if (e.target === root) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && root.classList.contains("lightbox--open")) close();
    });
  }

  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("reveal--visible");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
  }

  function setTitle() {
    document.title = `${cfg.businessName} — ${cfg.tagline}`.slice(0, 70);
  }

  setTitle();
  buildNav();
  buildHero();
  buildServices();
  buildAbout();
  buildAboutSecondary();
  buildGallery();
  buildTestimonials();
  buildCta();
  buildContact();
  buildFooter();
  buildFloat();
  initNavbarScroll();
  initLightbox();
  initReveal();
})();
