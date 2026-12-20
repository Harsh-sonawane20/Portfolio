/**
 * MyResume Portfolio Scripts — Harshal Gangadhar Sonawane
 */
(function () {
  "use strict";

  const header = document.getElementById("header");
  const headerToggleBtn = document.querySelector(".header-toggle");
  const scrollTopBtn = document.querySelector(".scroll-top");
  const navLinks = document.querySelectorAll(".navmenu a");

  function setHeaderOpen(open) {
    if (!header || !headerToggleBtn) return;
    header.classList.toggle("header-show", open);
    const icon = headerToggleBtn.querySelector("i");
    if (icon) {
      icon.classList.toggle("bi-list", !open);
      icon.classList.toggle("bi-x", open);
    }
    headerToggleBtn.setAttribute("aria-expanded", String(open));
  }

  if (headerToggleBtn) {
    headerToggleBtn.addEventListener("click", () => {
      setHeaderOpen(!header.classList.contains("header-show"));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (header && header.classList.contains("header-show")) {
        setHeaderOpen(false);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header && header.classList.contains("header-show")) {
      setHeaderOpen(false);
    }
  });

  // Scroll-top button
  function toggleScrollTop() {
    if (!scrollTopBtn) return;
    if (window.scrollY > 180) {
      scrollTopBtn.classList.add("active");
    } else {
      scrollTopBtn.classList.remove("active");
    }
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Navmenu scrollspy
  function updateScrollspy() {
    const scrollPos = window.scrollY + 220;
    navLinks.forEach((link) => {
      if (!link.hash) return;
      const section = document.querySelector(link.hash);
      if (!section) return;
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollPos >= top && scrollPos <= bottom) {
        navLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("load", () => {
    toggleScrollTop();
    updateScrollspy();
  });
  document.addEventListener("scroll", () => {
    toggleScrollTop();
    updateScrollspy();
  }, { passive: true });

  // Typed.js initialization
  const typedEl = document.querySelector(".typed");
  if (typedEl) {
    const itemsAttr = typedEl.getAttribute("data-typed-items") || "";
    const strings = itemsAttr.split(",").map((s) => s.trim()).filter(Boolean);
    if (typeof window.Typed === "function" && strings.length > 0) {
      new window.Typed(".typed", {
        strings,
        loop: true,
        typeSpeed: 65,
        backSpeed: 35,
        backDelay: 1800
      });
    }
  }

  // Animate skill progress bars when visible
  const skillSection = document.querySelector("#skills");
  const progressBars = document.querySelectorAll(".skills .progress-bar");

  function fillProgressBars() {
    progressBars.forEach((bar) => {
      const val = bar.getAttribute("aria-valuenow") || "0";
      bar.style.width = `${val}%`;
    });
  }

  if (skillSection && progressBars.length > 0) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              fillProgressBars();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.15 }
      );
      observer.observe(skillSection);
    } else {
      fillProgressBars();
    }
  }

  // Project filtering
  const filterButtons = document.querySelectorAll(".project-filters li");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("filter-active"));
      btn.classList.add("filter-active");

      const filter = btn.getAttribute("data-filter") || "*";
      projectItems.forEach((item) => {
        if (filter === "*" || item.classList.contains(filter.replace(".", ""))) {
          item.classList.remove("d-none");
        } else {
          item.classList.add("d-none");
        }
      });
    });
  });

  // Project details modal
  const PROJECT_DETAILS = {
    salaga: {
      title: "Salaga Project",
      subtitle: "Enterprise Service Request & Recruitment Plan System",
      stack: ["C#", "ASP.NET Core", "Web API", "SQL Server", "RBAC", "Workflow Automation"],
      bullets: [
        "Developed Service Request and Recruitment Plan modules using C#, ASP.NET Core, Web API, and SQL Server.",
        "Implemented end-to-end business workflows covering request creation, service assignment, status tracking, approvals, closure, and reporting.",
        "Implemented role-based access control, authorization, data validation, and approval workflows according to user responsibilities.",
        "Developed database-driven functionality for service requests, recruitment plans, status updates, and reporting.",
        "Improved process visibility by implementing structured request and approval workflows that reduced dependency on manual tracking."
      ]
    },
    accessControl: {
      title: "Access Control System – Face, Palm & RFID",
      subtitle: "Centralized Multi-Modal Security & Movement Tracking Backend",
      stack: ["Backend", "Face Recognition", "Palm Verification", "RFID", "RBAC", "Audit Logs", "SQL"],
      bullets: [
        "Contributed to a centralized access control system for managing employee and vehicle entry permissions using face recognition, palm verification, and RFID technologies.",
        "Developed backend functionality for access logs, user-device mapping, entry and exit records, and real-time data synchronization.",
        "Implemented role-based access control, reporting, and audit logs to support movement monitoring and security tracking.",
        "Designed database-driven workflows for centralized access management, user-device mapping, and movement tracking.",
        "Applied secure data handling and validation to maintain reliable access records and audit information."
      ]
    },
    library: {
      title: "Library Management System",
      subtitle: "MVC & Role-Based Database Application",
      stack: ["MVC Architecture", "OOP", "SQL", "RBAC", "Search & Tracking"],
      bullets: [
        "Developed a database-driven library management application for books, members, issue and return operations, availability tracking, and fine calculation.",
        "Implemented search and availability functionality to simplify book management and improve information accessibility.",
        "Designed separate admin and user roles with role-based access and appropriate permissions.",
        "Applied MVC architecture, Object-Oriented Programming, SQL-based data management, and structured application design."
      ]
    }
  };

  const projectModalEl = document.getElementById("projectDetailModal");
  if (projectModalEl) {
    projectModalEl.addEventListener("show.bs.modal", (event) => {
      const trigger = event.relatedTarget;
      if (!trigger) return;
      const key = trigger.getAttribute("data-project");
      const data = PROJECT_DETAILS[key];
      if (!data) return;

      document.getElementById("modalProjectTitle").textContent = data.title;
      document.getElementById("modalProjectSubtitle").textContent = data.subtitle;

      const tagsEl = document.getElementById("modalProjectTags");
      tagsEl.innerHTML = data.stack
        .map((tag) => `<span class="stack-pill">${tag}</span>`)
        .join("");

      const listEl = document.getElementById("modalProjectBullets");
      listEl.innerHTML = data.bullets
        .map((item) => `<li>${item}</li>`)
        .join("");
    });
  }

  // Dynamic footer year
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
