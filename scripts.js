// Offcanvas (mobile menu) anchor links: menu band hone ke BAAD scroll karo
// (menu khula ho to Bootstrap body scroll lock rakhta hai, is liye scroll fail ho sakta hai)
document.querySelectorAll('.offcanvas a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!window.bootstrap || !href || href.length < 2) return;

    const offcanvasEl = link.closest(".offcanvas");
    const instance = bootstrap.Offcanvas.getInstance(offcanvasEl);
    const target = document.querySelector(href);

    if (!instance || !target || !offcanvasEl.classList.contains("show")) return;

    e.preventDefault();
    offcanvasEl.addEventListener(
      "hidden.bs.offcanvas",
      () => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", href);
      },
      { once: true },
    );
    instance.hide();
  });
});

// About Page Stat Cards Counter

// document.addEventListener("DOMContentLoaded", () => {
//   const counters = document.querySelectorAll(".counter");

//   const runCounter = (counter) => {
//     const target = +counter.getAttribute("data-target");
//     let count = 0;

//     const updateCount = () => {
//       const remaining = target - count;

//       // Yahan magic hota hai: Bacha hua distance jitna kam hoga, increment utna hi chota hoga
//       const increment = remaining / 15; // Is '8' ko adjust kar ke speed control kar sakte hain (zyada number = aur slow)

//       if (count < target) {
//         // Math.max(increment, 1) ensure karta hai ke last mein ruk na jaye, kam az kam 1 add ho
//         count += Math.max(increment, 1);

//         // Agar count target se exceed kar jaye toh exact target set kar do
//         if (count >= target) {
//           counter.innerText = target.toLocaleString();
//         } else {
//           counter.innerText = Math.floor(count).toLocaleString();
//           setTimeout(updateCount, 45); // Speed/smoothness delay
//         }
//       } else {
//         counter.innerText = target.toLocaleString();
//       }
//     };
//     updateCount();
//   };

//   const observer = new IntersectionObserver(
//     (entries, observer) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           runCounter(entry.target);
//           observer.unobserve(entry.target);
//         }
//       });
//     },
//     { threshold: 0.5 },
//   );

//   counters.forEach((counter) => {
//     observer.observe(counter);
//   });
// });

new PureCounter();

// About Page Progress Bar JS
document.addEventListener("DOMContentLoaded", () => {
  const progressBars = document.querySelectorAll(".custom-progress-bar");

  const progressObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const targetWidth = bar.getAttribute("data-width");
          // Thoda sa delay de kar width apply karte hain taake animation smooth dikhe
          setTimeout(() => {
            bar.style.width = targetWidth;
          }, 200);
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.4 },
  );

  progressBars.forEach((bar) => {
    progressObserver.observe(bar);
  });
});

// Leadership & Executive Filter JS (Clean & Race-Free)
document.addEventListener("DOMContentLoaded", function () {
  // 1. Elements
  const leadershipSection = document.querySelector(
    ".leadership-and-executive-section",
  );
  const leadershipGrid = document.getElementById("leadershipGrid");
  const filterButtons = document.querySelectorAll(
    ".custom-leadership-pills .nav-link",
  );
  const leaderItems = document.querySelectorAll("#leadershipGrid .leader-item");

  if (!filterButtons.length || !leaderItems.length) return;
  //2. refreshAOS function
  let aosRefreshTimer = null;

  function refreshAOS(delay) {
    clearTimeout(aosRefreshTimer);
    aosRefreshTimer = setTimeout(() => {
      if (window.AOS) AOS.refresh();
    }, delay);
  }

  // 3. applyLeadershipFilter
  function applyLeadershipFilter(targetCategory, animate = true) {
    if (leadershipSection) {
      leadershipSection.setAttribute("data-active-filter", targetCategory);
    }

    if (leadershipGrid) {
      if (targetCategory === "founders") {
        leadershipGrid.classList.remove("row-cols-lg-2");
        leadershipGrid.classList.add("row-cols-1");
      } else {
        leadershipGrid.classList.add("row-cols-1", "row-cols-lg-2");
      }
    }

    leaderItems.forEach((item) => {
      if (item._hideTimer) {
        clearTimeout(item._hideTimer);
        item._hideTimer = null;
      }
      if (item._showTimer) {
        clearTimeout(item._showTimer);
        item._showTimer = null;
      }

      const rawCategories = (item.getAttribute("data-category") || "")
        .trim()
        .toLowerCase();
      const categories = rawCategories.split(/\s+/).filter(Boolean);

      let isMatch = false;
      if (targetCategory === "all") {
        isMatch = true;
      } else if (targetCategory === "all_members") {
        isMatch = !categories.includes("founders");
      } else {
        isMatch = categories.includes(targetCategory.toLowerCase());
      }

      if (isMatch) {
        item.style.display = "block";
        item.style.transition = "opacity 0.22s ease, transform 0.22s ease";
        item._showTimer = setTimeout(() => {
          item.style.opacity = "1";
          item.style.transform = "scale(1)";
        }, 20);
      } else if (animate) {
        item.style.transition = "opacity 0.15s ease, transform 0.15s ease";
        item.style.opacity = "0";
        item.style.transform = "scale(0.96)";
        item._hideTimer = setTimeout(() => {
          item.style.display = "none";
        }, 160);
      } else {
        item.style.display = "none";
      }
    });
    refreshAOS(animate ? 220 : 0);
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();

      filterButtons.forEach((btn) =>
        btn.classList.remove("active", "shadow-sm"),
      );
      this.classList.add("active", "shadow-sm");

      const targetCategory = this.getAttribute("data-filter");
      applyLeadershipFilter(targetCategory);
    });
  });

  // Page load par hamesha default active tab (Founders) apply karein
  const activeBtn =
    document.querySelector(".custom-leadership-pills .nav-link.active") ||
    filterButtons[0];
  const initialFilter = activeBtn
    ? activeBtn.getAttribute("data-filter")
    : "founders";
  applyLeadershipFilter(initialFilter, false);
});

// Tier Cards Filter JS
document.addEventListener("DOMContentLoaded", function () {
  const filterButtons = document.querySelectorAll(".tier-tab-btn");
  const tierCards = document.querySelectorAll(".tier-cards-container > .col");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // 1. Remove 'active' class from all buttons and add to clicked button
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      // 2. Get selected filter value
      const filterValue = this.getAttribute("data-filter");

      // 3. Filter Cards
      tierCards.forEach((card) => {
        const category = card.getAttribute("data-category");

        if (filterValue === "all" || category === filterValue) {
          card.style.display = "block";
          // Smooth fade-in effect
          card.style.opacity = "0";
          card.style.transform = "translateY(10px)";
          setTimeout(() => {
            card.style.transition = "opacity 0.3s ease, transform 0.3s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 50);
        } else {
          card.style.display = "none";
        }
      });
    });
  });
});

// Event Pages Javascript
// Active Pill Toggle JS (Events Page)
document.querySelectorAll(".events-focus-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document
      .querySelectorAll(".events-focus-pill")
      .forEach((item) => item.classList.remove("is-active"));
    pill.classList.add("is-active");
  });
});

// Event Calander Section
const gridBtn = document.getElementById("calendarGridViewBtn");
const listBtn = document.getElementById("calendarListViewBtn");
const calendarGrid = document.getElementById("eventsCalendarGrid");
const quarterBtns = document.querySelectorAll(".calendar-quarter-btn");
const calendarCols = document.querySelectorAll(".event-calendar-col");

if (gridBtn && listBtn && calendarGrid) {
  gridBtn.addEventListener("click", () => {
    calendarGrid.classList.remove("events-calendar-grid--list");
    gridBtn.classList.add("is-active");
    listBtn.classList.remove("is-active");
  });

  listBtn.addEventListener("click", () => {
    calendarGrid.classList.add("events-calendar-grid--list");
    listBtn.classList.add("is-active");
    gridBtn.classList.remove("is-active");
  });
}

quarterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    quarterBtns.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");

    const selectedQuarter = btn.dataset.quarter;
    calendarCols.forEach((col) => {
      const match =
        selectedQuarter === "all" || col.dataset.quarter === selectedQuarter;
      col.classList.toggle("d-none", !match);
    });
  });
});

// Membership tier buttons -> form "Apply as" dropdown auto-select
// Navbar ke "Join Community" button par data-tier nahi hai, is liye woh dropdown ko touch nahi karta.
document.addEventListener("DOMContentLoaded", () => {
  const applyAs = document.getElementById("applyAs");
  if (!applyAs) return;

  function selectTier(tier) {
    const exists = Array.from(applyAs.options).some((o) => o.value === tier);
    if (!tier || !exists) return false;
    applyAs.value = tier;
    applyAs.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }

  function highlightApplyAs() {
    applyAs.style.transition = "box-shadow 0.25s ease";
    applyAs.style.boxShadow = "0 0 0 3px rgba(0, 108, 73, 1)";
    setTimeout(() => (applyAs.style.boxShadow = ""), 1400);
  }

  // Same page: tier button click (scroll #apply-form href + CSS smooth scroll khud karta hai)
  document.querySelectorAll("[data-tier]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (selectTier(btn.dataset.tier)) {
        setTimeout(highlightApplyAs, 600); // scroll ke baad ring dikhe
      }
    });
  });

  // Doosre page se aaye to: membership.html?tier=startup#apply-form
  const tierFromUrl = new URLSearchParams(window.location.search).get("tier");
  if (selectTier(tierFromUrl)) {
    setTimeout(highlightApplyAs, 800);
  }
});
