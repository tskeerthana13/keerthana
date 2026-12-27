// =====================================
// SKILLS
// =====================================

const skills = [
    { name: "Python", value: 78, icon: "python", fallback: "Py" },
    { name: "C", value: 75, icon: "c", fallback: "C" },
    { name: "C++", value: 72, icon: "cplusplus", fallback: "C++" },
    { name: "DBMS", value: 60, icon: "mysql", fallback: "DB" },
    { name: "SQL", value: 58, icon: "mysql", fallback: "SQL" },
    { name: "Excel", value: 60, icon: "excel", fallback: "XL" },
    { name: "CSV", value: 55, icon: "csv", fallback: "CSV" },
    { name: "Machine Learning", value: 50, icon: "tensorflow", fallback: "ML" },
    { name: "IoT", value: 55, icon: "arduino", fallback: "IoT" },
    {
        name: "Digital System Design (DSD)",
        value: 58,
        icon: "verilog",
        fallback: "DSD"
    }
];


// =====================================
// LOGO LOADING
// =====================================

function createLogo(name, fallback) {

    const box = document.createElement("span");

    box.className = "skill-icon";

    const image = document.createElement("img");

    image.alt = "";

    image.addEventListener("error", () => {

        box.textContent = fallback;

    });

    image.src =
        "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/" +
        name + "/" + name + "-original.svg";

    box.appendChild(image);

    return box;
}


// =====================================
// DISPLAY SKILLS
// =====================================

const skillsGrid =
    document.getElementById("skillsGrid");

if (skillsGrid) {

    skillsGrid.replaceChildren();

    skills.forEach(skill => {

        const item = document.createElement("div");

        item.className = "skill";

        const logo = createLogo(
            skill.icon,
            skill.fallback
        );

        const info = document.createElement("div");

        info.className = "skill-info";

        const top = document.createElement("div");

        top.className = "skill-top";

        const name = document.createElement("span");

        name.textContent = skill.name;

        const value = document.createElement("span");

        value.textContent = skill.value + "%";

        top.append(name, value);

        const track = document.createElement("div");

        track.className = "progress-track";

        track.setAttribute("role", "progressbar");

        track.setAttribute("aria-label", skill.name);

        track.setAttribute("aria-valuenow", skill.value);

        track.setAttribute("aria-valuemin", "0");

        track.setAttribute("aria-valuemax", "100");

        const fill = document.createElement("div");

        fill.className = "progress-fill";

        fill.style.width = skill.value + "%";

        track.appendChild(fill);

        info.append(top, track);

        item.append(logo, info);

        skillsGrid.appendChild(item);

    });

}


// =====================================
// TOOLS AND LOGOS
// =====================================

const tools = [

    {
        name: "VS Code",
        icon: "vscode",
        fallback: "VS"
    },

    {
        name: "PyCharm",
        icon: "pycharm",
        fallback: "PC"
    },

    {
        name: "GitHub",
        icon: "github",
        fallback: "GH"
    },

    {
        name: "Kaggle",
        icon: "kaggle",
        fallback: "K"
    },

    {
        name: "Google Colab",
        icon: "googlecolab",
        fallback: "GC"
    }

];

const toolsGrid =
    document.getElementById("toolsGrid");

if (toolsGrid) {

    toolsGrid.replaceChildren();

    tools.forEach(tool => {

        const item = document.createElement("div");

        item.className = "tool-item";

        const logo = createLogo(
            tool.icon,
            tool.fallback
        );

        logo.className = "tool-logo";

        const name = document.createElement("span");

        name.textContent = tool.name;

        item.append(logo, name);

        toolsGrid.appendChild(item);

    });

}


// =====================================
// PROFILE PHOTO
// =====================================

// Relative paths work inside GitHub Pages
// repository websites.

document.querySelectorAll(".profile-image")
    .forEach(image => {

        const placeholder =
            image.parentElement.querySelector(
                ".photo-placeholder"
            );

        function showPhoto() {

            image.hidden = false;

            if (placeholder) {
                placeholder.hidden = true;
            }

        }

        function showPlaceholder() {

            image.hidden = true;

            if (placeholder) {
                placeholder.hidden = false;
            }

        }

        image.addEventListener("load", showPhoto);

        image.addEventListener("error", showPlaceholder);

        image.src = new URL(
            "assets/profile.jpeg",
            document.baseURI
        ).href;

        if (image.complete && image.naturalWidth > 0) {
            showPhoto();
        }

    });


// =====================================
// RESUME DOWNLOAD
// =====================================

document.querySelectorAll("a[download]")
    .forEach(link => {

        link.href = new URL(
            "assets/resume.pdf",
            document.baseURI
        ).href;

    });


// =====================================
// SIX PROJECTS
// =====================================

const projects = [

    {

        title:
            "Intelligent Adaptive Traffic Management & Signal Optimization System",

        category:
            "TRAFFIC • OPTIMIZATION",

        icon: "🚦",

        description:
            "A project exploring adaptive traffic signals and intelligent traffic management to improve traffic flow.",

        tags: [
            "Traffic Management",
            "Optimization",
            "AI"
        ]

    },

    {

        title:
            "Satellite Communication & Remote-Control System (IEEE Project)",

        category:
            "SATELLITE • COMMUNICATION",

        icon: "🛰️",

        description:
            "A project exploring satellite communication concepts and remote-control systems.",

        tags: [
            "Satellite",
            "Communication",
            "IEEE Project"
        ]

    },

    {

        title:
            "IoT-Based Smart Safety Monitoring & Alert System",

        category:
            "IOT • SAFETY",

        icon: "📡",

        description:
            "An IoT project exploring sensor-based safety monitoring and alert notifications.",

        tags: [
            "IoT",
            "Sensors",
            "Monitoring"
        ]

    },

    {

        title:
            "Website Traffic Growth & Trend Analysis",

        category:
            "PYTHON • DATA ANALYSIS",

        icon: "📈",

        description:
            "A data analysis project studying website traffic growth and trends through visualization.",

        tags: [
            "Python",
            "Analytics",
            "Visualization"
        ]

    },

    {

        title:
            "QuizNova – Interactive C Programming Quiz Platform",

        category:
            "C • QUIZ PLATFORM",

        icon: "💻",

        description:
            "An interactive quiz platform designed to practise and assess C programming concepts.",

        tags: [
            "C Programming",
            "Quiz",
            "Learning"
        ]

    },

    {

        title:
            "AI-Powered Student Performance Analytics & Recommendation System",

        category:
            "AI • DATA SCIENCE",

        icon: "🎓",

        description:
            "A student analytics project exploring performance insights and personalized learning recommendations.",

        tags: [
            "AI",
            "Analytics",
            "Recommendation"
        ]

    }

];


// =====================================
// PROJECT CAROUSEL
// =====================================

let projectIndex = 0;

function projectVisibleCount() {

    if (window.innerWidth <= 520) {
        return 1;
    }

    if (window.innerWidth <= 850) {
        return 2;
    }

    return 3;

}


function renderProjects() {

    const grid =
        document.getElementById("projectGrid");

    const dots =
        document.getElementById("projectDots");

    if (!grid || !dots) return;

    grid.replaceChildren();

    dots.replaceChildren();

    const count = Math.min(
        projectVisibleCount(),
        projects.length
    );

    for (let i = 0; i < count; i++) {

        const index =
            (projectIndex + i) % projects.length;

        const project = projects[index];

        const card =
            document.createElement("article");

        card.className =
            "glass project-card slide-in";

        const art =
            document.createElement("div");

        art.className = "project-art";

        const icon =
            document.createElement("span");

        icon.textContent = project.icon;

        icon.setAttribute("aria-hidden", "true");

        art.appendChild(icon);

        const badge =
            document.createElement("div");

        badge.className = "badge";

        badge.textContent = project.category;

        const title =
            document.createElement("h3");

        title.textContent = project.title;

        const description =
            document.createElement("p");

        description.textContent =
            project.description;

        const tags =
            document.createElement("div");

        tags.className = "tags";

        project.tags.forEach(tag => {

            const item =
                document.createElement("span");

            item.textContent = tag;

            tags.appendChild(item);

        });

        card.append(
            art,
            badge,
            title,
            description,
            tags
        );

        grid.appendChild(card);

    }

    projects.forEach((project, index) => {

        const dot =
            document.createElement("button");

        dot.type = "button";

        if (index === projectIndex) {
            dot.className = "selected";
        }

        dot.setAttribute(
            "aria-label",
            "Show project " + (index + 1)
        );

        dot.addEventListener("click", () => {

            projectIndex = index;

            renderProjects();

        });

        dots.appendChild(dot);

    });

}


// Next project

document.getElementById("projectNext")
    ?.addEventListener("click", () => {

        projectIndex =
            (projectIndex + 1) % projects.length;

        renderProjects();

    });


// Previous project

document.getElementById("projectPrev")
    ?.addEventListener("click", () => {

        projectIndex =
            (projectIndex - 1 + projects.length)
            % projects.length;

        renderProjects();

    });


// =====================================
// CERTIFICATE SETTINGS
// =====================================

// Your public GitHub repository

const githubOwner =
    "Keerthana-selvaraj1306";

const githubRepo =
    "tskeerthana";

let certificates = [];

let certificateIndex = 0;


// =====================================
// LOAD CERTIFICATES
// =====================================

// GitHub Pages:
// Reads certificate filenames from GitHub.
//
// Local Flask:
// Uses the existing /api/certificates route.

async function loadCertificates() {

    const status =
        document.getElementById("certificateStatus");

    if (!status) return;

    status.textContent = "Loading certificates...";

    try {

        let files = [];

        const isGitHubPages =
            window.location.hostname.endsWith(".github.io");

        if (isGitHubPages) {

            const apiURL =
                "https://api.github.com/repos/" +
                githubOwner + "/" +
                githubRepo +
                "/contents/assets/certificates";

            const response = await fetch(apiURL);

            if (!response.ok) {

                throw new Error(
                    "GitHub certificate list could not be loaded. " +
                    "Check the repository name and certificates folder."
                );

            }

            const items = await response.json();

            if (!Array.isArray(items)) {

                throw new Error(
                    "Invalid GitHub folder response."
                );

            }

            files = items
                .filter(item =>
                    item.type === "file" &&
                    /\.(png|jpe?g|webp)$/i.test(item.name)
                )
                .map(item => item.name);

        } else {

            const response = await fetch(
                "/api/certificates"
            );

            if (!response.ok) {

                throw new Error(
                    "Start app.py to load certificates locally."
                );

            }

            files = await response.json();

        }

        if (!Array.isArray(files)) {

            throw new Error(
                "Invalid certificate list."
            );

        }

        certificates = files.sort((a, b) =>
            a.localeCompare(b, undefined, {
                numeric: true
            })
        );

        if (certificates.length === 0) {

            status.textContent =
                "No certificate images found.";

            updateCertButtons();

            return;

        }

        status.textContent = "";

        certificateIndex = 0;

        renderCertificates();

    } catch (error) {

        console.error(error);

        status.textContent =
            "Certificates could not load. Check the GitHub repository and assets/certificates folder.";

        updateCertButtons();

    }

}


// =====================================
// CERTIFICATE IMAGE PATH
// =====================================

function certificatePath(file) {

    return new URL(

        "assets/certificates/" +
        encodeURIComponent(file),

        document.baseURI

    ).href;

}


// =====================================
// DISPLAY CERTIFICATES VERTICALLY
// =====================================

function renderCertificates() {

    const grid =
        document.getElementById("certificateGrid");

    const dots =
        document.getElementById("certDots");

    if (!grid || !dots) return;

    grid.replaceChildren();

    dots.replaceChildren();

    if (certificates.length === 0) {

        updateCertButtons();

        return;

    }

    // Show two certificates vertically.

    const count = Math.min(
        2,
        certificates.length
    );

    for (let i = 0; i < count; i++) {

        const index =
            (certificateIndex + i)
            % certificates.length;

        const file = certificates[index];

        const path = certificatePath(file);

        const button =
            document.createElement("button");

        button.type = "button";

        button.className =
            "certificate-image slide-in";

        button.setAttribute(
            "aria-label",
            "Open certificate " + (index + 1)
        );

        const image =
            document.createElement("img");

        image.src = path;

        image.alt =
            "Certificate " + (index + 1);

        image.loading = "lazy";

        image.addEventListener("error", () => {

            button.hidden = true;

        });

        button.appendChild(image);

        button.addEventListener("click", () => {

            openCertificate(path);

        });

        grid.appendChild(button);

    }

    certificates.forEach((file, index) => {

        const dot =
            document.createElement("button");

        dot.type = "button";

        if (index === certificateIndex) {
            dot.className = "selected";
        }

        dot.setAttribute(
            "aria-label",
            "Show certificate " + (index + 1)
        );

        dot.addEventListener("click", () => {

            certificateIndex = index;

            renderCertificates();

        });

        dots.appendChild(dot);

    });

    updateCertButtons();

}


// =====================================
// CERTIFICATE ARROW BUTTONS
// =====================================

function updateCertButtons() {

    const previous =
        document.getElementById("certPrev");

    const next =
        document.getElementById("certNext");

    const disabled =
        certificates.length < 2;

    if (previous) {
        previous.disabled = disabled;
    }

    if (next) {
        next.disabled = disabled;
    }

}


// Next certificate

document.getElementById("certNext")
    ?.addEventListener("click", () => {

        if (!certificates.length) return;

        certificateIndex =
            (certificateIndex + 1)
            % certificates.length;

        renderCertificates();

    });


// Previous certificate

document.getElementById("certPrev")
    ?.addEventListener("click", () => {

        if (!certificates.length) return;

        certificateIndex =
            (certificateIndex - 1 + certificates.length)
            % certificates.length;

        renderCertificates();

    });


// =====================================
// FULL CERTIFICATE PREVIEW
// =====================================

function openCertificate(path) {

    const dialog =
        document.getElementById("imageDialog");

    const image =
        document.getElementById("largeCertificate");

    if (!dialog || !image) return;

    image.src = path;

    dialog.showModal();

}


// Close certificate

document.getElementById("closeImage")
    ?.addEventListener("click", () => {

        document.getElementById("imageDialog")
            ?.close();

    });


// =====================================
// MOBILE MENU
// =====================================

const menuBtn =
    document.getElementById("menuBtn");

const navigation =
    document.getElementById("navigation");

menuBtn?.addEventListener("click", () => {

    if (!navigation) return;

    const open =
        navigation.classList.toggle("open");

    menuBtn.setAttribute(
        "aria-expanded",
        String(open)
    );

});


const navLinks =
    document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigation?.classList.remove("open");

        menuBtn?.setAttribute(
            "aria-expanded",
            "false"
        );

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


// =====================================
// ACTIVE NAVIGATION
// =====================================

const sections =
    document.querySelectorAll("section[id]");

function updateNavigation() {

    let current = "home";

    sections.forEach(section => {

        const top =
            section.getBoundingClientRect().top;

        if (top <= 150) {
            current = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.toggle(

            "active",

            link.getAttribute("href") === "#" + current

        );

    });

}

window.addEventListener(
    "scroll",
    updateNavigation,
    { passive: true }
);


// =====================================
// DARK / LIGHT MODE
// =====================================

const themeBtn =
    document.getElementById("themeBtn");

function setTheme(light) {

    document.body.classList.toggle(
        "light",
        light
    );

    if (themeBtn) {

        themeBtn.textContent =
            light ? "☾" : "☼";

        themeBtn.setAttribute(
            "aria-pressed",
            String(light)
        );

    }

    try {

        localStorage.setItem(
            "portfolioTheme",
            light ? "light" : "dark"
        );

    } catch (error) {

        // Storage may be unavailable.

    }

}


try {

    setTheme(
        localStorage.getItem("portfolioTheme") === "light"
    );

} catch (error) {

    setTheme(false);

}


themeBtn?.addEventListener("click", () => {

    setTheme(
        !document.body.classList.contains("light")
    );

});


// =====================================
// SCROLL ANIMATIONS
// =====================================

const reducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


if (
    "IntersectionObserver" in window &&
    !reducedMotion
) {

    const observer =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.remove(
                        "pending"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        }, {
            threshold: 0
        });


    document.querySelectorAll(".reveal")
        .forEach(section => {

            section.classList.add("pending");

            observer.observe(section);

        });

}


// =====================================
// CONTACT FORM
// =====================================

// No Gmail password required.
//
// Opens the visitor's configured email app.
//
// The visitor must press Send in that app.

const contactForm =
    document.getElementById("contactForm");

const formStatus =
    document.getElementById("formStatus");


contactForm?.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const formData =
            new FormData(contactForm);

        const name = String(
            formData.get("name") || ""
        ).trim();

        const email = String(
            formData.get("email") || ""
        ).trim();

        const message = String(
            formData.get("message") || ""
        ).trim();


        if (!name || !email || !message) {

            if (formStatus) {

                formStatus.textContent =
                    "Please fill in all fields.";

            }

            return;

        }


        const ownerEmail =
            "tskeerthana13@gmail.com";


        const subject = encodeURIComponent(

            "Portfolio Message from " + name

        );


        const body = encodeURIComponent(

            "Hello Keerthana,\n\n" +

            "Name: " + name + "\n" +

            "Email: " + email + "\n\n" +

            "Message:\n" + message + "\n"

        );


        const mailtoLink =

            "mailto:" + ownerEmail +

            "?subject=" + subject +

            "&body=" + body;


        if (formStatus) {

            formStatus.textContent =

                "Please press Send in your email app. " +

                "If it does not open, email " +

                ownerEmail + " directly.";

        }


        window.location.href = mailtoLink;

    }
);


// =====================================
// WINDOW RESIZE
// =====================================

let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        renderProjects();

        if (window.innerWidth > 850) {

            navigation?.classList.remove("open");

            menuBtn?.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }, 200);

});


// =====================================
// INITIAL WEBSITE LOAD
// =====================================

renderProjects();

loadCertificates();

updateNavigation();