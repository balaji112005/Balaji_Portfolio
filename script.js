// Enable animations only when JavaScript is running
document.documentElement.classList.add("js-enabled");
// ===================================
// BALAJI S - PORTFOLIO JAVASCRIPT
// ===================================


// 1. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuBtn.textContent = isOpen ? "×" : "☰";

    menuBtn.setAttribute("aria-expanded", isOpen);

});


// 2. CLOSE MENU AFTER CLICKING A LINK

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(item => {

    item.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// 3. SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.15
    }

);


// Apply animation to all reveal elements

const revealElements = document.querySelectorAll(".reveal");

revealElements.forEach(element => {

    observer.observe(element);

});


// 4. AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 5. ACTIVE NAVIGATION HIGHLIGHT

const sections = document.querySelectorAll("main section");

const navLinksList = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navLinksList.forEach(link => {

                    link.classList.remove("active-link");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {

                        link.classList.add("active-link");

                    }

                });

            }

        });

    },

    {
        threshold: 0.35
    }

);

sections.forEach(section => {

    sectionObserver.observe(section);

});
