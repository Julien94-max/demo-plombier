/* ==========================================================================
   AQUAPRO AIN — interactions & animations
   ========================================================================== */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- year ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- navbar scroll state ---------- */
  const nav = $(".nav");
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 40);
    const top = $(".fab__top");
    if (top) top.classList.toggle("show", window.scrollY > 600);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  const burger = $(".burger");
  if (burger) {
    burger.addEventListener("click", () =>
      document.body.classList.toggle("menu-open")
    );
    $$(".drawer a").forEach((a) =>
      a.addEventListener("click", () =>
        document.body.classList.remove("menu-open")
      )
    );
  }

  /* ---------- reveal on scroll ---------- */
  const revealEls = $$(".reveal");
  if (revealEls.length) {
    if (reduce || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("in"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* ---------- animated counters ---------- */
  const counters = $$("[data-count]");
  if (counters.length) {
    const animate = (el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = (el.dataset.decimals && parseInt(el.dataset.decimals)) || 0;
      const dur = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = (target * eased).toFixed(decimals);
        el.textContent = decimals
          ? val.replace(".", ",")
          : Math.round(val).toLocaleString("fr-FR");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (reduce || !("IntersectionObserver" in window)) {
      counters.forEach((el) => (el.textContent = el.dataset.count));
    } else {
      const io2 = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              animate(e.target);
              io2.unobserve(e.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach((el) => io2.observe(el));
    }
  }

  /* ---------- FAQ accordion ---------- */
  $$(".faq__item").forEach((item) => {
    const q = $(".faq__q", item);
    const a = $(".faq__a", item);
    if (!q || !a) return;
    q.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      $$(".faq__item").forEach((i) => {
        i.classList.remove("open");
        const aa = $(".faq__a", i);
        if (aa) aa.style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });

  /* ---------- testimonials carousel ---------- */
  const track = $(".ttrack");
  if (track) {
    const prev = $("[data-tprev]");
    const next = $("[data-tnext]");
    const step = () => {
      const card = $(".tcard", track);
      return card ? card.offsetWidth + 24 : 360;
    };
    if (prev) prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    if (next) next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  }

  /* ---------- before / after slider ---------- */
  $$(".ba").forEach((ba) => {
    const after = $(".ba__after", ba);
    const handle = $(".ba__handle", ba);
    if (!after || !handle) return;
    let dragging = false;
    const set = (clientX) => {
      const rect = ba.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(2, Math.min(98, pct));
      after.style.clipPath = `inset(0 0 0 ${pct}%)`;
      handle.style.left = pct + "%";
    };
    const start = () => (dragging = true);
    const end = () => (dragging = false);
    const move = (e) => {
      if (!dragging) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      set(x);
    };
    handle.addEventListener("mousedown", start);
    handle.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("mouseup", end);
    window.addEventListener("touchend", end);
    window.addEventListener("mousemove", move);
    window.addEventListener("touchmove", move, { passive: true });
    ba.addEventListener("click", (e) => set(e.clientX));
  });

  /* ---------- image fallback (never broken) ---------- */
  $$("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", function handler() {
      img.removeEventListener("error", handler);
      const wrap = img.parentElement;
      // panes already carry their own gradient — just hide the broken image
      if (wrap && !wrap.classList.contains("ba__pane")) {
        wrap.classList.add("img-fallback");
      }
      img.style.display = "none";
    });
  });

  /* ---------- form validation ---------- */
  $$("form[data-validate]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      $$("[required]", form).forEach((input) => {
        const field = input.closest(".field");
        const ok = input.type === "email"
          ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())
          : input.value.trim().length > 0;
        if (field) field.classList.toggle("error", !ok);
        if (!ok) valid = false;
      });
      if (!valid) return;
      const success = $(".form-success", form.parentElement) || $(".form-success", form);
      if (success) {
        $$(".form-grid, .form-fields", form).forEach((g) => (g.style.display = "none"));
        const btn = $("button[type=submit]", form);
        if (btn) btn.style.display = "none";
        const micro = $(".form-micro", form);
        if (micro) micro.style.display = "none";
        success.classList.add("show");
      } else {
        form.reset();
        alert("Merci ! Votre demande a bien été envoyée. (Démo)");
      }
    });
    $$("input,select,textarea", form).forEach((i) =>
      i.addEventListener("input", () => {
        const f = i.closest(".field");
        if (f) f.classList.remove("error");
      })
    );
  });

  /* ---------- back to top ---------- */
  const topBtn = $(".fab__top");
  if (topBtn)
    topBtn.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );

  /* ---------- social proof toasts ---------- */
  const toast = $(".toast");
  if (toast && !reduce) {
    const msgs = [
      ["Sophie de Bourg-en-Bresse", "vient de demander un devis · il y a 4 min"],
      ["Thomas d'Oyonnax", "a noté l'intervention 5 étoiles · il y a 12 min"],
      ["Laurent de Gex", "a réservé un dépannage · il y a 18 min"],
      ["Nadia d'Ambérieu-en-Bugey", "a signé un contrat entretien · il y a 27 min"],
      ["Marc de Belley", "vient d'appeler l'astreinte · il y a 33 min"],
    ];
    let idx = 0;
    const nameEl = $(".toast b", toast);
    const descEl = $(".toast small", toast);
    const show = () => {
      const [n, d] = msgs[idx % msgs.length];
      if (nameEl) nameEl.textContent = n;
      if (descEl) descEl.textContent = d;
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 5200);
      idx++;
    };
    const close = $(".toast__close", toast);
    if (close) close.addEventListener("click", () => toast.classList.add("hidden") || (toast.style.display = "none"));
    setTimeout(show, 6000);
    setInterval(show, 16000);
  }

  /* ---------- entry popup ---------- */
  const modal = $(".modal");
  if (modal) {
    const KEY = "aquapro_popup_seen";
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
    const open = () => {
      modal.classList.add("show");
      try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    };
    const close = () => modal.classList.remove("show");
    if (!seen) setTimeout(open, 6500);
    $$("[data-modal-close]", modal).forEach((b) => b.addEventListener("click", close));
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* ---------- active nav link by path ---------- */
  const path = location.pathname.split("/").pop() || "index.html";
  $$(".nav__links a, .drawer a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href && href === path) a.classList.add("active");
  });

  /* ---------- cursor spotlight on service cards ---------- */
  if (!reduce) {
    $$(".svc").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
        card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
      });
    });
  }
})();
