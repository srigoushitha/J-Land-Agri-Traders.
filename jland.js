
// Welcome message
window.addEventListener("load", function () {
    alert("Welcome to J-Land Agri Traders! 🌴");
});

// Navigation active effect
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.forEach(function (item) {
            item.style.color = "white";
        });

        link.style.color = "#ffd66b";
    });
});

// Product card animation
const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {
    card.addEventListener("mouseover", function () {
        card.style.backgroundColor = "#e1f2d5";
    });

    card.addEventListener("mouseout", function () {
        card.style.backgroundColor = "white";
    });
});

// Contact message
const contact = document.querySelector("#contact");

contact.addEventListener("click", function () {
    console.log("Thank you for visiting J-Land Agri Traders!");
});

// Current year
document.querySelector("footer p").innerHTML =
    "© " + new Date().getFullYear() + " J-Land Agri Traders";

// Back to top
window.addEventListener("scroll", function () {
    console.log("Welcome to J-Land Agri Traders!");
});
