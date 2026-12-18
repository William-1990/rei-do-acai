
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Menu mobile
menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    menuToggle.textContent = navMenu.classList.contains("open") ? "✕" : "☰";
});

// Fecha o menu ao clicar em um link
document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});

// Filtro do cardápio
const filters = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product-card");

filters.forEach(filter => {
    filter.addEventListener("click", () => {
        filters.forEach(item => item.classList.remove("active"));
        filter.classList.add("active");

        const category = filter.dataset.filter;

        products.forEach(product => {
            const show = category === "todos" ||
                product.dataset.category === category;

            product.classList.toggle("hidden", !show);
        });
    });
});

// Pedidos pelo WhatsApp
const whatsappNumber = "5551991343319";

document.querySelectorAll(".order-button").forEach(button => {
    button.addEventListener("click", () => {
        const product = button.dataset.product;

        const message = `Olá! Gostaria de consultar e pedir: ${product}.`;
        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank");
    });
});

// Ano automático
document.getElementById("year").textContent = new Date().getFullYear();
