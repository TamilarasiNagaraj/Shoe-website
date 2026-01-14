document.addEventListener("DOMContentLoaded", () => {

    // ===== MEGA MENUS =====
    const megaMenus = {
        womenToggle: "womenMenu",
        mensToggle: "mensMenu",
        kidsToggle: "kidsMenu",
        brandsToggle: "brandsMenu"
    };

    Object.keys(megaMenus).forEach(toggleId => {
        const toggle = document.getElementById(toggleId);
        const menu = document.getElementById(megaMenus[toggleId]);

        if (!toggle || !menu) return;

        toggle.addEventListener("click", e => {
            e.preventDefault();
            e.stopPropagation();

            closeAll();
            menu.classList.toggle("active");
        });
    });

    // ===== OFFERS =====
    const offersToggle = document.getElementById("offersToggle");
    const offersMenu = document.getElementById("offersMenu");

    if (offersToggle && offersMenu) {
        offersToggle.addEventListener("click", e => {
            e.preventDefault();
            e.stopPropagation();

            closeAll();
            offersMenu.classList.toggle("active");
        });

        offersMenu.addEventListener("click", e => {
            e.stopPropagation();
        });
    }

    // ===== CLOSE ALL =====
    function closeAll() {
        document.querySelectorAll(".mega-menu").forEach(m =>
            m.classList.remove("active")
        );
        document.querySelectorAll(".offers-dropdown").forEach(o =>
            o.classList.remove("active")
        );
    }

    document.addEventListener("click", closeAll);
});
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
}, 3000);

function openFilters() {
  document.getElementById("filtersRow1").style.display = "none";
  document.getElementById("filtersRow2").style.display = "flex";
}

function closeFilters() {
  document.getElementById("filtersRow2").style.display = "none";
  document.getElementById("filtersRow1").style.display = "flex";

  document.querySelectorAll(".dropdown").forEach(d => d.style.display = "none");
}

function toggleDropdown(el) {
  const dropdown = el.nextElementSibling;

  document.querySelectorAll(".dropdown").forEach(d => {
    if (d !== dropdown) d.style.display = "none";
  });

  dropdown.style.display =
    dropdown.style.display === "block" ? "none" : "block";
}

const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const tabs = document.querySelectorAll(".auth-tab");

    function showLogin() {
        loginForm.classList.add("active");
        registerForm.classList.remove("active");
        tabs[0].classList.add("active");
        tabs[1].classList.remove("active");
    }

    function showRegister() {
        registerForm.classList.add("active");
        loginForm.classList.remove("active");
        tabs[1].classList.add("active");
        tabs[0].classList.remove("active");
    }

    // 👇 ENSURE REGISTER TAB IS DEFAULT ON PAGE LOAD
    document.addEventListener("DOMContentLoaded", () => {
        showRegister();
    });

    document.getElementById("womenToggle").addEventListener("click", function () {
    document.getElementById("womenMenu").classList.toggle("show");
});