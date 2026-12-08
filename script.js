// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.textContent = "☰";
    });
});


// =========================
// NEWSLETTER FORM
// =========================

const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("emailInput");
const newsletterMessage = document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (email === "") {
        newsletterMessage.textContent = "Please enter your email address.";
        return;
    }

    newsletterMessage.textContent =
        "Thank you for subscribing to AURORA! 🌿";

    newsletterMessage.style.color = "#71836a";

    newsletterForm.reset();
});


// =========================
// ADD TO BAG BUTTONS
// =========================

const productButtons = document.querySelectorAll(".product-btn");

productButtons.forEach(button => {

    button.addEventListener("click", () => {

        const productName =
            button.parentElement.querySelector("h3").textContent;

        button.textContent = "Added ✓";
        button.style.background = "#71836a";

        alert(productName + " added to your bag!");

        setTimeout(() => {
            button.textContent = "Add to Bag";
            button.style.background = "";
        }, 2000);

    });

});