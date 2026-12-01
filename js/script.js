
// MENU RESPONSIVO

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
const themeToggle = document.getElementById("themeToggle");

function aplicarTema(tema) {
    const modoEscuro = tema === "dark";
    document.body.classList.toggle("dark-mode", modoEscuro);
    themeToggle.setAttribute("aria-pressed", String(modoEscuro));
    themeToggle.setAttribute(
        "aria-label",
        modoEscuro ? "Ativar modo claro" : "Ativar modo escuro"
    );
    themeToggle.querySelector(".theme-toggle-label").textContent = modoEscuro
        ? "Modo claro"
        : "Modo escuro";
    themeToggle.querySelector("i").setAttribute("data-lucide", modoEscuro ? "sun" : "moon");
    if (window.lucide) lucide.createIcons();
}

const temaSalvo = localStorage.getItem("tema") || "light";
aplicarTema(temaSalvo);

themeToggle.addEventListener("click", () => {
    const novoTema = document.body.classList.contains("dark-mode") ? "light" : "dark";
    localStorage.setItem("tema", novoTema);
    aplicarTema(novoTema);
});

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
