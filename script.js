const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu-principal");
const temaToggle = document.querySelector(".tema-toggle");

function fecharMenu() {
    menu.classList.remove("ativo");
    menuToggle.classList.remove("ativo");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
}

menuToggle.addEventListener("click", () => {
    const aberto = menu.classList.toggle("ativo");
    menuToggle.classList.toggle("ativo", aberto);
    menuToggle.setAttribute("aria-expanded", String(aberto));
    menuToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});

// Os links usam scroll suave nativo e o menu é fechado após a escolha.
menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", fecharMenu);
});

const temaSalvo = localStorage.getItem("tema");
const temaInicial = temaSalvo || "escuro";

function aplicarTema(tema) {
    const temaClaro = tema === "claro";
    document.body.classList.toggle("tema-claro", temaClaro);
    temaToggle.querySelector("span").textContent = temaClaro ? "☾" : "☼";
    temaToggle.setAttribute("aria-label", temaClaro ? "Ativar tema escuro" : "Ativar tema claro");
}

aplicarTema(temaInicial);

temaToggle.addEventListener("click", () => {
    const novoTema = document.body.classList.contains("tema-claro") ? "escuro" : "claro";
    localStorage.setItem("tema", novoTema);
    aplicarTema(novoTema);
});

const elementosAnimados = document.querySelectorAll(
    ".hero-conteudo, .hero-visual, .sobre, .aprendizado .secao-cabecalho, .card, .contato"
);

elementosAnimados.forEach((elemento) => elemento.classList.add("revelar"));

if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver(
        (entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visivel");
                    observador.unobserve(entrada.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    elementosAnimados.forEach((elemento) => observador.observe(elemento));
} else {
    elementosAnimados.forEach((elemento) => elemento.classList.add("visivel"));
}
