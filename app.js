(function () {
  "use strict";

  const config = window.EVENT_CONFIG;
  if (!config) {
    console.error("Không tìm thấy window.EVENT_CONFIG từ file event-config.js");
    return;
  }

  const $ = (selector) => document.querySelector(selector);
  const setText = (selector, value) => {
    const el = $(selector);
    if (el && value !== undefined && value !== null) {
      el.textContent = value;
    }
  };

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
   * 1. CONFETTI HELPERS (Gold, Navy, Pastel, Cream)
   * ---------------------------------------------------------------------- */
  const CONFETTI_COLORS = ["#D4AF37", "#1E293B", "#BFD7EA", "#F3EFE6", "#E6D7C3"];

  function fireWelcomeConfetti() {
    if (prefersReducedMotion || typeof window.confetti !== "function") return;
    window.confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.65 },
      colors: CONFETTI_COLORS,
      disableForReducedMotion: true,
    });
  }

  /* ------------------------------------------------------------------------
   * 2. TOAST NOTIFICATION
   * ---------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-shown");
    }, 2600);
  }

  /* ------------------------------------------------------------------------
   * 3. GUEST PERSONALIZATION & DOCUMENT HYDRATION
   * ---------------------------------------------------------------------- */
  function sanitizeGuestText(value, maxLen = 80) {
    if (typeof value !== "string") return "";
    return value.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, maxLen);
  }

  function resolveGuestContext() {
    const params = new URLSearchParams(window.location.search);
    const keyParam = sanitizeGuestText(
      params.get("to") || params.get("guest") || params.get("id") || "",
      80
    );
    const nameParam = sanitizeGuestText(params.get("name") || "", 80);

    const guestMap = config.guests || {};
    if (keyParam) {
      const normalizedKey = keyParam.toLowerCase();
      const matchedEntry = Object.entries(guestMap).find(
        ([k]) => k.toLowerCase() === normalizedKey
      );
      if (matchedEntry) {
        const profile = matchedEntry[1] || {};
        return {
          name: sanitizeGuestText(profile.name || keyParam),
          customMessage: profile.message || null,
        };
      }
      // Fallback: if ?to=Lan Anh is passed without a key in config.guests, treat it as guest name
      return {
        name: nameParam || keyParam,
        customMessage: null,
      };
    }

    if (nameParam) {
      return {
        name: nameParam,
        customMessage: null,
      };
    }

    return { name: "", customMessage: null };
  }

  function hydrateDocument() {
    const { cover, graduate, hero, event, parking, timeline, message, contact } =
      config;
    const guest = resolveGuestContext();

    document.title = guest.name
      ? `Thiệp Mời Tốt Nghiệp — ${graduate.fullName} (Kính mời ${guest.name})`
      : `Thiệp Mời Tốt Nghiệp — ${graduate.fullName}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        `Trân trọng kính mời bạn đến chung vui trong Lễ Tốt Nghiệp của ${graduate.fullName} (${event.fullDateTimeDisplay}).`
      );
    }

    // Cover Overlay
    if (cover) {
      setText("#cover-monogram", graduate.monogram);
      setText("#cover-eyebrow", cover.eyebrow);
      setText("#cover-title", cover.title);
      setText("#cover-graduate", `${graduate.fullName} · ${graduate.classYear}`);
      setText("#cover-date", event.fullDateTimeDisplay);
      setText("#cover-subtitle", cover.subtitle);
      setText("#cover-btn-text", cover.buttonText);
      setText("#cover-hint", cover.hintText);

      const guestBadge = $("#cover-guest-badge");
      if (guestBadge && guest.name) {
        setText("#cover-guest-prefix", `${cover.guestPrefix || "Kính mời"}:`);
        setText("#cover-guest-name", guest.name);
        guestBadge.classList.remove("hidden");
        guestBadge.classList.add("inline-flex");
      }
    }

    // Header
    setText("#nav-monogram", graduate.monogram);
    setText("#nav-name", graduate.shortName);
    setText("#nav-year", graduate.classYear);

    // Hero
    setText("#hero-eyebrow", hero.eyebrow);
    setText("#hero-title", hero.title);
    setText("#hero-graduate-name", graduate.fullName);
    setText("#hero-degree", graduate.degree);
    setText("#hero-university", graduate.university);
    setText("#hero-subtitle", hero.subtitle);
    setText("#hero-date", event.fullDateTimeDisplay);
    setText("#hero-venue", event.venueName);
    setText("#hero-primary-cta", hero.primaryCtaText);
    setText("#hero-secondary-cta", hero.secondaryCtaText);
    setText("#hero-class-badge", graduate.classYear);

    const portraitImg = $("#hero-portrait");
    const portraitFallback = $("#hero-portrait-fallback");
    if (portraitImg) {
      portraitImg.src = graduate.portraitUrl;
      portraitImg.alt = graduate.portraitAlt || graduate.fullName;
      portraitImg.addEventListener("error", () => {
        portraitImg.classList.add("hidden");
        if (portraitFallback) {
          portraitFallback.classList.remove("hidden");
          portraitFallback.classList.add("flex");
        }
      });
    }

    // Countdown subtitle
    setText("#countdown-subtitle", event.fullDateTimeDisplay);

    // Personal Message (hỗ trợ lời ngỏ riêng cho từng khách, fallback về mặc định)
    const customMsg = guest.customMessage || {};
    const resolvedHeading = customMsg.heading || message.heading;
    const defaultGuestGreeting = guest.name
      ? (message.greetingWithGuest || "Thương gửi {name},").replace(
          "{name}",
          guest.name
        )
      : message.greeting;
    const resolvedGreeting = customMsg.greeting || defaultGuestGreeting;
    const resolvedParagraphs =
      Array.isArray(customMsg.paragraphs) && customMsg.paragraphs.length
        ? customMsg.paragraphs
        : message.paragraphs;
    const resolvedClosing = customMsg.closing || message.closing;

    setText("#message-heading", resolvedHeading);
    setText("#message-greeting", resolvedGreeting);
    setText("#message-closing", resolvedClosing);
    setText("#message-signature", graduate.shortName);

    const paragraphsContainer = $("#message-paragraphs");
    if (paragraphsContainer && Array.isArray(resolvedParagraphs)) {
      paragraphsContainer.replaceChildren();
      resolvedParagraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        paragraphsContainer.appendChild(p);
      });
    }

    // Event Details
    setText("#detail-date", event.dateDisplay);
    setText("#detail-time", event.timeRange);
    setText("#detail-venue", event.venueName);
    setText("#detail-address", event.address);
    setText("#detail-parking", event.parkingNote);

    const mapsLink = $("#detail-maps-link");
    if (mapsLink && event.googleMapsUrl) {
      mapsLink.href = event.googleMapsUrl;
    }

    // Parking Modal Content
    const parkingBtn = $("#open-parking-btn");
    const parkingList = $("#parking-list");
    if (parking && Array.isArray(parking.spots) && parking.spots.length) {
      setText("#open-parking-btn-text", parking.buttonText || "Địa điểm gửi xe");
      setText("#parking-eyebrow", parking.eyebrow);
      setText("#parking-title", parking.title);
      setText("#parking-desc", parking.description);

      if (parkingList) {
        parkingList.replaceChildren();
        parking.spots.forEach((spot, idx) => {
          const li = document.createElement("li");
          li.className =
            "flex items-center justify-between gap-3.5 rounded-2xl border border-navy/10 bg-[#F7F3EA] p-4 transition-colors hover:border-gold/50";

          const left = document.createElement("div");
          left.className = "flex items-start gap-3.5 min-w-0";

          const badge = document.createElement("span");
          badge.className =
            "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white";
          badge.textContent = String(idx + 1);

          const textWrap = document.createElement("div");
          textWrap.className = "min-w-0";

          const name = document.createElement("p");
          name.className = "text-sm font-semibold text-navy sm:text-[15px]";
          name.textContent = spot.name;

          const detail = document.createElement("p");
          detail.className = "mt-0.5 text-xs leading-relaxed text-navy-soft sm:text-[13px]";
          detail.textContent = spot.detail;

          textWrap.appendChild(name);
          textWrap.appendChild(detail);
          left.appendChild(badge);
          left.appendChild(textWrap);
          li.appendChild(left);

          if (spot.mapUrl) {
            const mapAnchor = document.createElement("a");
            mapAnchor.href = spot.mapUrl;
            mapAnchor.target = "_blank";
            mapAnchor.rel = "noopener noreferrer";
            mapAnchor.className =
              "shrink-0 whitespace-nowrap text-xs font-semibold text-[#B84A39] transition-colors hover:text-navy sm:text-sm";
            mapAnchor.textContent = "Bản đồ ›";
            li.appendChild(mapAnchor);
          }

          parkingList.appendChild(li);
        });
      }
    } else if (parkingBtn) {
      parkingBtn.classList.add("hidden");
    }

    // Timeline
    const timelineList = $("#timeline-list");
    if (timelineList && Array.isArray(timeline)) {
      timelineList.replaceChildren();
      timeline.forEach((step, idx) => {
        const li = document.createElement("li");
        li.className = "relative";

        const dot = document.createElement("span");
        dot.className =
          "absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-gold bg-white sm:-left-[39px]";
        const innerDot = document.createElement("span");
        innerDot.className = "h-1.5 w-1.5 rounded-full bg-gold";
        dot.appendChild(innerDot);

        const timeBadge = document.createElement("span");
        timeBadge.className =
          "inline-block rounded-full bg-pastel-soft px-3 py-1 text-xs font-semibold tracking-wide text-navy";
        timeBadge.textContent = step.time;

        const title = document.createElement("h4");
        title.className = "mt-2 font-serif text-lg font-semibold text-navy sm:text-xl";
        title.textContent = `${idx + 1}. ${step.title}`;

        const desc = document.createElement("p");
        desc.className = "mt-1 text-sm leading-relaxed text-navy-soft";
        desc.textContent = step.description;

        li.appendChild(dot);
        li.appendChild(timeBadge);
        li.appendChild(title);
        li.appendChild(desc);
        timelineList.appendChild(li);
      });
    }

    // Footer Contact
    setText("#footer-note", contact.note);
    setText("#footer-phone-text", contact.phoneDisplay);

    const phoneLink = $("#footer-phone-link");
    if (phoneLink) phoneLink.href = contact.phoneHref;

    const zaloLink = $("#footer-zalo-link");
    if (zaloLink) {
      if (contact.zaloUrl) {
        zaloLink.href = contact.zaloUrl;
      } else {
        zaloLink.classList.add("hidden");
      }
    }

    const fbLink = $("#footer-facebook-link");
    if (fbLink) {
      if (contact.facebookUrl) {
        fbLink.href = contact.facebookUrl;
      } else {
        fbLink.classList.add("hidden");
      }
    }

    setText(
      "#footer-credit",
      `${graduate.fullName} • ${graduate.classYear} • Trân trọng đón tiếp bạn`
    );
  }

  /* ------------------------------------------------------------------------
   * 4. REAL-TIME COUNTDOWN TIMER
   * ---------------------------------------------------------------------- */
  function initCountdown() {
    const targetMs = new Date(config.event.targetDateISO).getTime();
    if (Number.isNaN(targetMs)) return;

    const daysEl = $("#cd-days");
    const hoursEl = $("#cd-hours");
    const minsEl = $("#cd-minutes");
    const secsEl = $("#cd-seconds");
    const endedBanner = $("#countdown-ended");

    const pad = (num) => String(num).padStart(2, "0");

    function update() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minsEl.textContent = "00";
        secsEl.textContent = "00";
        if (endedBanner) endedBanner.classList.remove("hidden");
        return false;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(minutes);
      secsEl.textContent = pad(seconds);
      return true;
    }

    if (update()) {
      const interval = setInterval(() => {
        if (!update()) clearInterval(interval);
      }, 1000);
    }
  }

  /* ------------------------------------------------------------------------
   * 5. GOOGLE CALENDAR LINK
   * ---------------------------------------------------------------------- */
  function initGoogleCalendarLink() {
    const link = $("#add-calendar-link");
    if (!link) return;

    const start = new Date(config.event.targetDateISO);
    if (Number.isNaN(start.getTime())) {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Thời gian sự kiện chưa hợp lệ.");
      });
      return;
    }

    const durationMins = config.event.durationMinutes || 180;
    const end = new Date(start.getTime() + durationMins * 60 * 1000);
    const toGCalDate = (date) =>
      date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `Lễ Tốt Nghiệp - ${config.graduate.fullName}`,
      dates: `${toGCalDate(start)}/${toGCalDate(end)}`,
      details: `${config.graduate.degree} - ${config.graduate.university}. Liên hệ khi đến nơi: ${config.contact.phoneDisplay}`,
      location: `${config.event.venueName}, ${config.event.address}`,
      ctz: "Asia/Ho_Chi_Minh",
    });

    link.href = `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  /* ------------------------------------------------------------------------
   * 6. INVITATION COVER OVERLAY
   * ---------------------------------------------------------------------- */
  function initInvitationCover() {
    const overlay = $("#invitation-cover");
    const cardTrigger = $("#cover-card-trigger");
    const openBtn = $("#open-invite-btn");

    const triggerWelcomeConfetti = (delayMs) => {
      if (config.confetti?.fireOnPageLoad !== false) {
        setTimeout(fireWelcomeConfetti, delayMs);
      }
    };

    if (!overlay || config.cover?.enabled === false) {
      if (overlay) overlay.classList.add("hidden");
      document.body.classList.remove("cover-locked");
      triggerWelcomeConfetti(450);
      return;
    }

    let isOpened = false;

    function openInvitation() {
      if (isOpened) return;
      isOpened = true;

      if (prefersReducedMotion) {
        overlay.classList.add("hidden");
        overlay.setAttribute("aria-hidden", "true");
        document.body.classList.remove("cover-locked");
        window.scrollTo(0, 0);
        triggerWelcomeConfetti(100);
        return;
      }

      overlay.classList.add("is-opening");

      setTimeout(() => {
        overlay.classList.add("is-closing");
        document.body.classList.remove("cover-locked");
        window.scrollTo(0, 0);
        triggerWelcomeConfetti(150);
      }, 360);

      setTimeout(() => {
        overlay.classList.add("hidden");
        overlay.setAttribute("aria-hidden", "true");
      }, 920);
    }

    if (openBtn) {
      openBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openInvitation();
      });
    }

    if (cardTrigger) {
      cardTrigger.addEventListener("click", openInvitation);
    }
  }

  /* ------------------------------------------------------------------------
   * 8. PARKING LOCATIONS MODAL
   * ---------------------------------------------------------------------- */
  function initParkingModal() {
    const modal = $("#parking-modal");
    const openBtn = $("#open-parking-btn");
    const closeBtn = $("#parking-close");
    if (!modal || !openBtn) return;

    function openModal() {
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      if (modal.classList.contains("hidden")) return;
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.body.style.overflow = "";
    }

    openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
   * 9. COPY PHONE & SCROLL REVEAL
   * ---------------------------------------------------------------------- */
  function initCopyPhone() {
    const btn = $("#copy-phone-btn");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const phone = config.contact.phoneDisplay;
      try {
        await navigator.clipboard.writeText(phone);
        showToast(`Đã sao chép SĐT: ${phone}`);
      } catch {
        showToast(`Số điện thoại: ${phone}`);
      }
    });
  }

  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal-item");
    if (!items.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
   * BOOTSTRAP
   * ---------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateDocument();
    initInvitationCover();
    initCountdown();
    initGoogleCalendarLink();
    initParkingModal();
    initCopyPhone();
    initScrollReveal();
  });
})();
