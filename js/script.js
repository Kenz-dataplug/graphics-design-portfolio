// ============================
// MOBILE MENU
// ============================

const menuBtn = document.getElementById("menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// Close menu when a link is clicked

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});

// ============================
// DARK / LIGHT MODE
// ============================

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeToggle.innerHTML =
        '<i class="fas fa-sun"></i>';

}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark =
        document.body.classList.contains("dark");

    if (isDark) {

        localStorage.setItem("theme", "dark");

        themeToggle.innerHTML =
            '<i class="fas fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        themeToggle.innerHTML =
            '<i class="fas fa-moon"></i>';
    }

});

// ============================
// IMAGE MODAL
// ============================

const modal =
    document.querySelector(".modal");

const modalImg =
    document.getElementById("modal-image");

const closeModal =
    document.querySelector(".close-modal");

const portfolioImages =
    document.querySelectorAll(".portfolio-card img");

portfolioImages.forEach(image => {

    image.addEventListener("click", () => {

        modal.style.display = "flex";

        modalImg.src = image.src;

    });

});

closeModal.addEventListener("click", () => {

    modal.style.display = "none";

});

modal.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

    }

});

// ============================
// SCROLL REVEAL ANIMATION
// ============================

const revealElements = document.querySelectorAll(
    ".hero-content, .hero-image, .about-card, .skill-card, .portfolio-card, .contact-form"
);

const revealOnScroll = () => {

    revealElements.forEach(element => {

        const windowHeight =
            window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {

            element.classList.add("show");

        }

    });

};

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

// ============================
// ACTIVE NAVIGATION LINK
// ============================

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.clientHeight;

        if (
            pageYOffset >= sectionTop &&
            pageYOffset < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active-link");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active-link");

        }

    });

});

// ============================
// HEADER SHADOW ON SCROLL
// ============================

const header =
    document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 5px 20px rgba(0,0,0,0.15)";

    } else {

        header.style.boxShadow = "none";

    }

});

// ============================
// SMOOTH SCROLL
// ============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// ============================
// CONTACT FORM
// ============================

const contactForm =
    document.querySelector(".contact-form");

const successMessage =
    document.getElementById("success-message");

const errorMessage =
    document.getElementById("error-message");

contactForm.addEventListener(
    "submit",
    async function(e){

        e.preventDefault();

        successMessage.style.display = "none";
        errorMessage.style.display = "none";

        const formData =
            new FormData(contactForm);

        try{

            const response =
                await fetch(
                    contactForm.action,
                    {
                        method:"POST",
                        body:formData,
                        headers:{
                            "Accept":"application/json"
                        }
                    }
                );

            if(response.ok){

                successMessage.style.display =
                    "block";

                contactForm.reset();

            }else{

                errorMessage.style.display =
                    "block";
            }

        }catch(error){

            errorMessage.style.display =
                "block";

            console.error(error);
        }
    }
);
const viewButtons = document.querySelectorAll(".view-btn");

viewButtons.forEach(button => {

    button.addEventListener("click", () => {

        const image =
            button.closest(".portfolio-card")
            .querySelector("img");

        modal.style.display = "flex";

        modalImg.src = image.src;

    });

});