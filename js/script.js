
// MENU RESPONSIVO

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    const aberto = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", aberto);

    menuToggle.innerHTML = aberto
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

    if (window.lucide) {
        lucide.createIcons();
    }
});

// FECHAR MENU AO CLICAR EM UM LINK

document.querySelectorAll(".navigation a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i data-lucide="menu"></i>';

        if (window.lucide) {
            lucide.createIcons();
        }
    });
});

// GERAR CURRÍCULO PDF

function gerarPDF() {
    window.print();
}

// ANO AUTOMÁTICO NO RODAPÉ

document.getElementById("year").textContent = new Date().getFullYear();

// CARREGAR ÍCONES

if (window.lucide) {
    lucide.createIcons();
}
