// ===== Brew & Bean | Cafe - script.js =====

document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // ELEMENTS
    // =====================================================

    const navLinks = document.querySelectorAll(".navbar a");

    const sections = document.querySelectorAll(
        "section.home, section.menu, section.about, section.contact"
    );

    const header = document.querySelector(".site-header");

    // IMPORTANT:
    // You have 3 menu buttons.
    // querySelectorAll gets ALL of them.
    const menuButtons = document.querySelectorAll("#menu-button, .menu-button");

    // Visit Us button
    const visitBtns = document.querySelectorAll(".visit-btn");

    // Desktop toggle button
    const desktopToggle = document.getElementById("desktop-toggle");

    // Navbar
    const navbar = document.querySelector(".navbar");


    // =====================================================
    // MENU BUTTONS - ALL 3 BUTTONS
    // =====================================================

    menuButtons.forEach((button) => {

        button.addEventListener("click", (e) => {

            e.preventDefault();

            const menuSection = document.getElementById("menu-section");

            if (menuSection) {

                menuSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

            // Close mobile navigation if it is open
            if (navbar) {
                navbar.classList.remove("active");
            }

        });

    });


    // =====================================================
    // VISIT US BUTTONS
    // =====================================================

    visitBtns.forEach((button) => {

        button.addEventListener("click", (e) => {

            e.preventDefault();

            const contactSection =
                document.querySelector(".contact");

            if (contactSection) {

                contactSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================================
    // SMOOTH SCROLL FOR NAVIGATION LINKS
    // =====================================================

    navLinks.forEach((link) => {

        link.addEventListener("click", (e) => {

            const href = link.getAttribute("href");

            if (href && href.startsWith("#")) {

                const target = document.querySelector(href);

                if (target) {

                    e.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                    setActiveLink(link);

                }

            }

        });

    });


    // =====================================================
    // ACTIVE NAVIGATION LINK
    // =====================================================

    function setActiveLink(activeLink) {

        navLinks.forEach((link) => {
            link.classList.remove("active");
        });

        if (activeLink) {
            activeLink.classList.add("active");
        }

    }


    // =====================================================
    // SECTION MAP
    // =====================================================

    const sectionMap = [
        {
            id: "home",
            el: document.querySelector(".home")
        },

        {
            id: "menu",
            el: document.querySelector("#menu-section, .menu-section, .menu")
        },

        {
            id: "about",
            el: document.querySelector(".about")
        },

        {
            id: "contact",
            el: document.querySelector(".contact")
        }

    ].filter((item) => item.el);


    // =====================================================
    // ACTIVE NAV LINK WHILE SCROLLING
    // =====================================================

    function onScrollSpy() {

        const scrollTop =
            window.scrollY +
            (header ? header.offsetHeight + 20 : 80);

        let current = sectionMap.length
            ? sectionMap[0].id
            : null;


        sectionMap.forEach((section) => {

            if (section.el.offsetTop <= scrollTop) {
                current = section.id;
            }

        });


        navLinks.forEach((link) => {

            const href = link
                .getAttribute("href")
                ?.replace("#", "");

            link.classList.toggle(
                "active",
                href === current
            );

        });

    }


    // =====================================================
    // HEADER SHADOW / SHRINK ON SCROLL
    // =====================================================

    function onHeaderScroll() {

        if (!header) return;

        if (window.scrollY > 20) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }


    // =====================================================
    // SCROLL EVENT
    // =====================================================

    window.addEventListener("scroll", () => {

        onScrollSpy();
        onHeaderScroll();

    });


    // =====================================================
    // RUN ON PAGE LOAD
    // =====================================================

    onScrollSpy();
    onHeaderScroll();


    // =====================================================
    // DESKTOP / MOBILE VIEW TOGGLE
    // =====================================================

    function toggleDesktopView() {

        const viewport =
            document.querySelector(
                'meta[name="viewport"]'
            );

        if (!viewport) return;


        if (
            viewport.content.includes("width=1024")
        ) {

            viewport.content =
                "width=device-width, initial-scale=1.0";

            if (desktopToggle) {

                desktopToggle.innerText =
                    "View Desktop Site";

            }

        } else {

            viewport.content =
                "width=1024";

            if (desktopToggle) {

                desktopToggle.innerText =
                    "View Mobile Site";

            }

        }

    }


    // =====================================================
    // DESKTOP TOGGLE CLICK
    // =====================================================

    if (desktopToggle) {

        desktopToggle.addEventListener(
            "click",
            toggleDesktopView
        );

    }


    // =====================================================
    // OPTIONAL HAMBURGER NAVIGATION
    // =====================================================
    // This is separate from your 3 "View Our Menu" buttons.
    //
    // If your HTML has:
    //
    // <button id="hamburger-button">☰</button>
    //
    // this code will open/close .navbar
    // =====================================================

    const hamburgerButtons =
        document.querySelectorAll(
            "#hamburger-button, .hamburger-button"
        );


    hamburgerButtons.forEach((button) => {

        button.addEventListener("click", (e) => {

            e.preventDefault();
            e.stopPropagation();

            if (!navbar) return;

            navbar.classList.toggle("active");

            const isOpen =
                navbar.classList.contains("active");

            button.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

        });

    });


    // =====================================================
    // CLOSE HAMBURGER MENU AFTER NAV LINK CLICK
    // =====================================================

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            if (navbar) {
                navbar.classList.remove("active");
            }

            hamburgerButtons.forEach((button) => {

                button.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    });


    // =====================================================
    // CLOSE HAMBURGER MENU WHEN CLICKING OUTSIDE
    // =====================================================

    document.addEventListener("click", (e) => {

        if (!navbar) return;

        const clickedInsideNavbar =
            navbar.contains(e.target);

        const clickedHamburger =
            Array.from(hamburgerButtons).some(
                (button) => button.contains(e.target)
            );


        if (
            navbar.classList.contains("active") &&
            !clickedInsideNavbar &&
            !clickedHamburger
        ) {

            navbar.classList.remove("active");

            hamburgerButtons.forEach((button) => {

                button.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        }

    });


    // =====================================================
    // ESC KEY CLOSES HAMBURGER MENU
    // =====================================================

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape" && navbar) {

            navbar.classList.remove("active");

            hamburgerButtons.forEach((button) => {

                button.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        }

    });

});