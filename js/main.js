(function () {
  "use strict";

  var body = document.body;
  var contactEmail = body.dataset.contactEmail || "hola@pulseautomations.es";
  var waitlistEndpoint = body.dataset.waitlistEndpoint || "api/waitlist.php";
  var statsEndpoint = body.dataset.waitlistStatsEndpoint || "api/stats.php";
  var fallbackBaseCount = parseInt(body.dataset.waitlistBaseCount || "9", 10);

  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.querySelector(".site-nav");
  var yearEl = document.getElementById("year");
  var waitlistCountEl = document.getElementById("waitlist-count");
  var waitlistCountWordEl = document.getElementById("waitlist-count-word");
  var gratisTag = document.getElementById("waitlist-gratis-tag");

  var currentCount = fallbackBaseCount;

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setLink(id, href) {
    var el = document.getElementById(id);
    if (el) {
      el.href = href;
    }
  }

  setLink("footer-contact", "mailto:" + contactEmail);

  function agencyWord(count) {
    return count === 1 ? "agencia" : "agencias";
  }

  function updateWaitlistCount(count, animate) {
    if (!Number.isFinite(count) || count < 0) return;

    currentCount = count;

    if (waitlistCountEl) {
      waitlistCountEl.textContent = String(count);
      if (animate) {
        waitlistCountEl.classList.remove("is-bump");
        void waitlistCountEl.offsetWidth;
        waitlistCountEl.classList.add("is-bump");
        window.setTimeout(function () {
          waitlistCountEl.classList.remove("is-bump");
        }, 450);
      }
    }

    if (waitlistCountWordEl) {
      waitlistCountWordEl.textContent = agencyWord(count);
    }
  }

  function loadWaitlistStats() {
    fetch(statsEndpoint, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    })
      .then(function (response) {
        return response.json().then(function (data) {
          return { ok: response.ok, data: data };
        });
      })
      .then(function (result) {
        if (result.ok && result.data && typeof result.data.count === "number") {
          updateWaitlistCount(result.data.count, false);
        }
      })
      .catch(function () {
        updateWaitlistCount(fallbackBaseCount, false);
      });
  }

  loadWaitlistStats();

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      navToggle.setAttribute("aria-label", open ? "Abrir menú" : "Cerrar menú");
      siteNav.classList.toggle("is-open", !open);
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Abrir menú");
        siteNav.classList.remove("is-open");
      });
    });
  }

  var revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealItems.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if (gratisTag && "IntersectionObserver" in window) {
    var gratisObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            gratisTag.classList.add("is-glow");
            gratisObserver.unobserve(gratisTag);
          }
        });
      },
      { threshold: 0.6 }
    );
    gratisObserver.observe(gratisTag);
  }

  var waitlistForm = document.getElementById("waitlist-form");
  var waitlistSuccess = document.getElementById("waitlist-success");
  var waitlistError = document.getElementById("waitlist-error");
  var waitlistSubmit = document.getElementById("waitlist-submit");
  var successEmail = document.getElementById("waitlist-success-email");

  if (waitlistForm) {
    waitlistForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (waitlistError) {
        waitlistError.hidden = true;
        waitlistError.textContent = "";
      }

      var formData = new FormData(waitlistForm);
      var payload = {
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        agency: String(formData.get("agency") || "").trim(),
        team_size: String(formData.get("team_size") || "").trim(),
        website: String(formData.get("website") || "").trim(),
      };

      if (!payload.name || !payload.email) {
        showWaitlistError("Completa tu nombre y correo electrónico.");
        return;
      }

      if (!isValidEmail(payload.email)) {
        showWaitlistError("Introduce un correo electrónico válido.");
        return;
      }

      if (waitlistSubmit) {
        waitlistSubmit.disabled = true;
        setSubmitLabel("Enviando…");
      }

      fetch(waitlistEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      })
        .then(function (response) {
          return response.json().then(function (data) {
            return { ok: response.ok, data: data };
          });
        })
        .then(function (result) {
          if (!result.ok || !result.data.ok) {
            throw new Error(result.data.error || "No se pudo completar el registro.");
          }

          if (successEmail) {
            successEmail.textContent = payload.email;
          }

          if (typeof result.data.count === "number") {
            updateWaitlistCount(result.data.count, result.data.is_new === true);
          } else if (result.data.is_new === true) {
            updateWaitlistCount(currentCount + 1, true);
          }

          waitlistForm.hidden = true;
          if (waitlistSuccess) {
            waitlistSuccess.hidden = false;
          }
        })
        .catch(function (error) {
          showWaitlistError(error.message || "Error de conexión. Inténtalo de nuevo.");
          resetSubmitButton();
        });
    });
  }

  function showWaitlistError(message) {
    if (!waitlistError) return;
    waitlistError.textContent = message;
    waitlistError.hidden = false;
  }

  function setSubmitLabel(text) {
    if (!waitlistSubmit) return;
    var label = waitlistSubmit.querySelector("span");
    if (label) {
      label.textContent = text;
    } else {
      waitlistSubmit.textContent = text;
    }
  }

  function resetSubmitButton() {
    if (!waitlistSubmit) return;
    waitlistSubmit.disabled = false;
    setSubmitLabel("Reservar mi cupo");
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
})();
