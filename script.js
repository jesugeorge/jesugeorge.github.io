/* =========================================================
   JESUDAS GEORGE — PORTFOLIO INTERACTIVITY
========================================================= */

(() => {
    "use strict";

    // ===============================
    // Mobile Navigation
    // ===============================
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // ===============================
    // Navbar Scroll & Active Section Link
    // ===============================
    const navbar = document.getElementById("navbar");
    const navLinks = Array.from(document.querySelectorAll('#navMenu a[href^="#"]'));
    const sections = navLinks
        .map(link => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    const onScroll = () => {
        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 10);
        }

        const scrollPos = window.scrollY + 130;
        let currentId = "";
        for (const section of sections) {
            if (section.offsetTop <= scrollPos) {
                currentId = section.id;
            }
        }
        navLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
        });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // ===============================
    // Toast Notification
    // ===============================
    const toast = document.getElementById("toast");
    let toastTimer = null;

    const showToast = message => {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
    };

    // ===============================
    // Copy Email / Phone Buttons (with fallback)
    // ===============================
    const copyText = async value => {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(value);
            return true;
        }
        const temp = document.createElement("textarea");
        temp.value = value;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.focus();
        temp.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(temp);
        return ok;
    };

    document.querySelectorAll("[data-copy]").forEach(btn => {
        btn.addEventListener("click", async () => {
            const value = btn.dataset.copy;
            const label = btn.dataset.label || "Value";
            try {
                await copyText(value);
                showToast(`${label} copied: ${value}`);
            } catch {
                showToast(`${label}: ${value}`);
            }
        });
    });

    // ===============================
    // Project Architecture Modal
    // ===============================
    const projectData = {
        serverless: {
            kicker: "Project 01 · Multi-Cloud Serverless Pipeline",
            title: "Serverless Document Orchestration & Multi-Cloud Pipeline",
            date: "Feb 2024 – Sep 2025",
            summary:
                "Designed a scalable, event-driven document ingestion engine on AWS using Python and Java to orchestrate unstructured file transformations and real-time asset indexing.",
            bullets: [
                "Orchestrated unstructured file transformations via AWS Step Functions and S3 event triggers.",
                "Built serverless REST endpoints through API Gateway linked with concurrent Lambda functions, parsing nested XML/JSON and transforming templates via custom XSLT rules.",
                "Configured asynchronous event streams using SQS and DynamoDB tables, managing continuous asset indexing with OpenText Media Management (OTMM) for rapid content lookups.",
                "Packaged application components into Docker containers managed within Kubernetes clusters, applying reliable schema updates across global shards with Flyway DB Migration scripts.",
                "Integrated automated session management and secure JWT validation paths, safeguarding real-time execution states with strict transaction management rules."
            ],
            tags: ["Python", "Java", "AWS Lambda", "Step Functions", "API Gateway", "S3", "SQS", "DynamoDB", "Docker", "Kubernetes", "Flyway", "JWT", "XSLT"],
            url: "https://github.com/jesugeorge"
        },
        ledger: {
            kicker: "Project 02 · Distributed Backend Gateway",
            title: "Distributed Cryptographic Token Ledger & Multi-Cloud Gateway",
            date: "Nov 2023 – Feb 2024",
            summary:
                "Engineered a resilient multi-cloud backend gateway modernizing legacy SOAP integrations into clean JSON services with polyglot persistence and event-driven routing.",
            bullets: [
                "Developed a backend gateway translating legacy SOAP envelopes into clean JSON formats, utilizing GCP virtual instances and Azure Cosmos DB schemas for high-availability data persistence.",
                "Implemented relational and document modeling using Hibernate and ORM across PostgreSQL and MongoDB clusters.",
                "Leveraged RabbitMQ and Apache Kafka for resilient, decoupled event routing across distributed components."
            ],
            tags: ["SOAP", "JSON", "GCP", "Azure Cosmos DB", "Hibernate / ORM", "PostgreSQL", "MongoDB", "RabbitMQ", "Kafka"],
            url: "https://github.com/jesugeorge"
        }
    };

    const modal = document.getElementById("projectModal");
    const modalKicker = document.getElementById("modalKicker");
    const modalTitle = document.getElementById("modalTitle");
    const modalDate = document.getElementById("modalDate");
    const modalSummary = document.getElementById("modalSummary");
    const modalBullets = document.getElementById("modalBullets");
    const modalTags = document.getElementById("modalTags");
    const modalLink = document.getElementById("modalLink");
    const modalClose = document.getElementById("modalClose");
    const modalDone = document.getElementById("modalDone");
    let lastFocused = null;

    const closeModal = () => {
        if (!modal) return;
        modal.hidden = true;
        document.body.style.overflow = "";
        if (lastFocused) lastFocused.focus();
    };

    const openModal = key => {
        const data = projectData[key];
        if (!modal || !data) return;
        lastFocused = document.activeElement;

        modalKicker.textContent = data.kicker;
        modalTitle.textContent = data.title;
        modalDate.textContent = data.date;
        modalSummary.textContent = data.summary;
        modalLink.href = data.url;

        modalBullets.innerHTML = "";
        data.bullets.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            modalBullets.appendChild(li);
        });

        modalTags.innerHTML = "";
        data.tags.forEach(tag => {
            const span = document.createElement("span");
            span.textContent = tag;
            modalTags.appendChild(span);
        });

        modal.hidden = false;
        document.body.style.overflow = "hidden";
        modalClose.focus();
    };

    document.querySelectorAll("[data-project]").forEach(btn => {
        btn.addEventListener("click", () => openModal(btn.dataset.project));
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalDone) modalDone.addEventListener("click", closeModal);
    if (modal) {
        modal.addEventListener("click", e => {
            if (e.target === modal) closeModal();
        });
    }
    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && modal && !modal.hidden) {
            closeModal();
        }
    });

    // ===============================
    // Dynamic Copyright Year
    // ===============================
    const footerYear = document.getElementById("footerYear");
    if (footerYear) {
        footerYear.textContent = `© ${new Date().getFullYear()} Jesudas George`;
    }
})();
