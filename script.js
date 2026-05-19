document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // SCROLL SUAVE MENU
    // =========================
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // =========================
    // FORMULÁRIO
    // =========================
    const form = document.getElementById("complaintForm");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const dados = {
            nome: document.getElementById("nome").value,
            email: document.getElementById("email").value,
            telefone: document.getElementById("telefone").value,
            categoria: document.getElementById("categoria").value,
            prioridade: document.getElementById("prioridade").value,
            endereco: document.getElementById("endereco").value,
            descricao: document.getElementById("descricao").value,
            status: "Aberto",
            data: new Date().toLocaleString()
        };

        // =========================
        // SIMULAÇÃO DE BANCO DE DADOS (acesse através do DevTools > localStorage)
        // =========================
        let banco = JSON.parse(localStorage.getItem("reclamacoes")) || [];

        banco.push(dados);

        localStorage.setItem("reclamacoes", JSON.stringify(banco));

        // =========================
        // POPUP ESTILIZADO
        // =========================
        abrirPopup("Reclamação enviada com sucesso!");

        // limpa formulário
        form.reset();
    });

});


// =========================
// FUNÇÃO DO POPUP
// =========================
function abrirPopup(msg) {
    const popup = document.getElementById("popup");
    const popupMessage = document.getElementById("popupMessage");

    popupMessage.textContent = msg;
    popup.style.display = "block";

    // tempo na tela
    setTimeout(() => {
        popup.classList.add("slide-out");

        setTimeout(() => {
            popup.style.display = "none";
            popup.classList.remove("slide-out");
        }, 400);

    }, 2500);
}