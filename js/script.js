// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeNavigation() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    document.body.classList.remove("menu-open");
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
            : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        document.body.classList.toggle("menu-open", isOpen);
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeNavigation);
    });

    document.addEventListener("click", event => {
        if (navLinks.classList.contains("active") &&
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)) {
            closeNavigation();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && navLinks.classList.contains("active")) {
            closeNavigation();
            menuToggle.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) closeNavigation();
    });
}

// ==============================
// HEADER SCROLL EFFECT
// ==============================

const header = document.querySelector(".header");

if (header) {
    const updateHeader = () => {
        header.classList.toggle("scrolled", window.scrollY > 24);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
}

// ==============================
// CONTACT ENQUIRY — WHATSAPP
// ==============================

const enquiryForm = document.querySelector("#enquiry-form");

if (enquiryForm) {
    enquiryForm.addEventListener("submit", event => {
        event.preventDefault();
        if (!enquiryForm.reportValidity()) return;

        const formData = new FormData(enquiryForm);
        const name = String(formData.get("name")).trim();
        const email = String(formData.get("email")).trim();
        const service = String(formData.get("service")).trim();
        const message = String(formData.get("message")).trim();

        const whatsappMessage = [
            "Hello fin. STUDIOS! I'd like to make an enquiry.",
            "",
            `Name: ${name}`,
            `Email: ${email}`,
            `Service: ${service}`,
            "",
            "Project details:",
            message
        ].join("\n");

        const whatsappURL = `https://wa.me/94721897134?text=${encodeURIComponent(whatsappMessage)}`;
        const whatsappWindow = window.open(whatsappURL, "_blank", "noopener,noreferrer");

        const status = document.querySelector("#form-status");
        if (status) {
            status.textContent = whatsappWindow
                ? "WhatsApp has opened with your enquiry. Review the message and press Send to submit it."
                : "If WhatsApp did not open, allow pop-ups for this site and try again.";
        }
    });
}
