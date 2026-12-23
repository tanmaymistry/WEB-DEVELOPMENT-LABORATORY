"use strict";

const THEME_STORAGE_KEY = "portfolio-theme";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates that a URL uses an allowed scheme (http/https) to prevent XSS.
 */
function sanitizeExternalUrl(rawUrl) {
    try {
        const parsed = new URL(rawUrl);
        if (parsed.protocol === "https:" || parsed.protocol === "http:") {
            return parsed.href;
        }
    } catch {
        // Ignore invalid URL
    }
    return null;
}

/**
 * Initializes Light/Dark theme toggle with localStorage & system preference.
 */
function initTheme() {
    const toggleBtn = document.getElementById("themeToggle");
    const toggleText = document.getElementById("themeToggleText");
    if (!toggleBtn || !toggleText) return;

    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    const prefersDark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = saved || (prefersDark ? "dark" : "light");

    const applyTheme = (theme) => {
        const isDark = theme === "dark";
        document.documentElement.setAttribute("data-theme", theme);
        toggleBtn.setAttribute("aria-pressed", String(isDark));
        toggleText.textContent = isDark ? "Light Mode" : "Dark Mode";
        toggleBtn.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    };

    applyTheme(initialTheme);

    toggleBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
            localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
            // Storage may be blocked in strict privacy contexts
        }
    });
}

/**
 * Initializes accessible mobile navigation toggle.
 */
function initMobileNav() {
    const menuToggle = document.getElementById("menuToggle");
    const primaryNav = document.getElementById("primaryNav");
    if (!menuToggle || !primaryNav) return;

    const closeMenu = () => {
        primaryNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = primaryNav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
            closeMenu();
            menuToggle.focus();
        }
    });
}

/**
 * Updates active navigation link indicator while scrolling sections.
 */
function initScrollSpy() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    if (!sections.length || !navLinks.length) return;

    const setActive = (id) => {
        navLinks.forEach((link) => {
            const isMatch = link.getAttribute("href") === `#${id}`;
            if (isMatch) {
                link.setAttribute("aria-current", "true");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                });
            },
            { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
        );
        sections.forEach((section) => observer.observe(section));
    }
}

/**
 * Safely fetches and renders data from student.json without innerHTML.
 */
async function loadPortfolio() {
    const mainEl = document.getElementById("main-content");
    const educationList = document.getElementById("educationList");
    const skillsGrid = document.getElementById("skillsGrid");
    const currentYearEl = document.getElementById("currentYear");

    if (currentYearEl) {
        currentYearEl.textContent = String(new Date().getFullYear());
    }

    try {
        const response = await fetch("student.json");
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: Unable to load student.json.`);
        }
        const data = await response.json();

        // Populate Profile & About Me
        if (data.profile) {
            const { name, role, location, about, email, github } = data.profile;
            if (name) {
                document.getElementById("navName").textContent = name;
                document.getElementById("about-heading").textContent = name;
                document.getElementById("footerName").textContent = name;
                document.title = `${name} | Personal Portfolio`;
            }
            if (role) {
                document.getElementById("heroRole").textContent = role;
            }
            if (location) {
                document.getElementById("heroLocation").textContent = location;
            }
            if (about) {
                document.getElementById("aboutDescription").textContent = about;
            }

            // Populate Contact Links safely
            const contactLinks = document.getElementById("contactLinks");
            contactLinks.textContent = "";

            if (email && EMAIL_PATTERN.test(email)) {
                const mailLink = document.createElement("a");
                mailLink.href = `mailto:${email}`;
                mailLink.textContent = `Email: ${email}`;
                contactLinks.appendChild(mailLink);
            }

            const safeGithub = github ? sanitizeExternalUrl(github) : null;
            if (safeGithub) {
                const ghLink = document.createElement("a");
                ghLink.href = safeGithub;
                ghLink.target = "_blank";
                ghLink.rel = "noopener noreferrer";
                ghLink.textContent = "GitHub Profile (opens in new tab)";
                contactLinks.appendChild(ghLink);
            }
        }

        // Populate Education safely
        educationList.textContent = "";
        if (Array.isArray(data.education)) {
            data.education.forEach((edu) => {
                const item = document.createElement("article");
                item.className = "edu-item";

                const degreeEl = document.createElement("h3");
                degreeEl.textContent = edu.degree || "";

                const metaEl = document.createElement("p");
                metaEl.className = "edu-meta";
                metaEl.textContent = [edu.institution, edu.year].filter(Boolean).join(" | ");

                const detailsEl = document.createElement("p");
                detailsEl.className = "edu-details";
                detailsEl.textContent = edu.details || "";

                item.append(degreeEl, metaEl, detailsEl);
                educationList.appendChild(item);
            });
        }

        // Populate Skills safely
        skillsGrid.textContent = "";
        if (Array.isArray(data.skills)) {
            data.skills.forEach((group) => {
                const box = document.createElement("div");
                box.className = "skill-box";

                const heading = document.createElement("h3");
                heading.textContent = group.category || "";

                const ul = document.createElement("ul");
                ul.className = "skill-tags";
                if (Array.isArray(group.items)) {
                    group.items.forEach((skill) => {
                        const li = document.createElement("li");
                        li.textContent = skill;
                        ul.appendChild(li);
                    });
                }

                box.append(heading, ul);
                skillsGrid.appendChild(box);
            });
        }
    } catch (error) {
        console.error("Failed to load portfolio data:", error);
        const showLoadError = (container, msg) => {
            if (!container) return;
            container.textContent = "";
            const p = document.createElement("p");
            p.className = "error-text";
            p.setAttribute("role", "alert");
            p.textContent = msg;
            container.appendChild(p);
        };
        showLoadError(
            educationList,
            "Unable to load education data dynamically. Please serve this site via GitHub Pages or a local server."
        );
        showLoadError(
            skillsGrid,
            "Unable to load skills data dynamically. Please serve this site via GitHub Pages or a local server."
        );
    } finally {
        if (mainEl) {
            mainEl.setAttribute("aria-busy", "false");
        }
    }
}

/**
 * Sets or clears an accessible inline validation error for a form field.
 */
function setFieldError(inputEl, errorEl, message) {
    if (message) {
        inputEl.setAttribute("aria-invalid", "true");
        errorEl.textContent = message;
    } else {
        inputEl.removeAttribute("aria-invalid");
        errorEl.textContent = "";
    }
}

/**
 * Initializes accessible contact form validation & feedback.
 */
function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const nameInput = document.getElementById("senderName");
    const emailInput = document.getElementById("senderEmail");
    const messageInput = document.getElementById("senderMessage");

    const nameError = document.getElementById("senderNameError");
    const emailError = document.getElementById("senderEmailError");
    const messageError = document.getElementById("senderMessageError");
    const feedback = document.getElementById("formFeedback");

    [
        [nameInput, nameError],
        [emailInput, emailError],
        [messageInput, messageError],
    ].forEach(([input, errorEl]) => {
        input.addEventListener("input", () => {
            if (input.getAttribute("aria-invalid") === "true") {
                setFieldError(input, errorEl, "");
            }
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        feedback.className = "feedback-msg";
        feedback.textContent = "";

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        let firstInvalid = null;

        if (!name) {
            setFieldError(nameInput, nameError, "Please enter your name.");
            firstInvalid = firstInvalid || nameInput;
        } else {
            setFieldError(nameInput, nameError, "");
        }

        if (!email) {
            setFieldError(emailInput, emailError, "Please enter your email address.");
            firstInvalid = firstInvalid || emailInput;
        } else if (!EMAIL_PATTERN.test(email)) {
            setFieldError(emailInput, emailError, "Please enter a valid email address.");
            firstInvalid = firstInvalid || emailInput;
        } else {
            setFieldError(emailInput, emailError, "");
        }

        if (!message) {
            setFieldError(messageInput, messageError, "Please enter a message.");
            firstInvalid = firstInvalid || messageInput;
        } else if (message.length < 10) {
            setFieldError(messageInput, messageError, "Message must be at least 10 characters long.");
            firstInvalid = firstInvalid || messageInput;
        } else {
            setFieldError(messageInput, messageError, "");
        }

        if (firstInvalid) {
            feedback.classList.add("is-error");
            feedback.textContent = "Please fix the highlighted fields above before submitting.";
            firstInvalid.focus();
            return;
        }

        feedback.classList.add("is-success");
        feedback.textContent = `Thank you, ${name}! Your message has been validated. Since this site is hosted statically, feel free to email directly using the link above.`;
        form.reset();
    });
}

initTheme();
initMobileNav();
initScrollSpy();
initContactForm();
loadPortfolio();
