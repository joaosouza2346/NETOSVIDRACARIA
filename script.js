// Preencher o serviço automaticamente a partir dos cards
document.querySelectorAll(".btn-orcamento").forEach(btn => {
    btn.addEventListener("click", () => {
        const servico = btn.dataset.servico;
        const select = document.querySelector("#servicoSelect");

        if (select) {
            select.value = servico;
        }
    });
});

// Botão enviar pelo WhatsApp
document.querySelector("#btnWhats").addEventListener("click", () => {
    const nome = document.querySelector("#nome").value;
    const telefone = document.querySelector("#telefone").value;
    const servico = document.querySelector("#servicoSelect").value;
    const local = document.querySelector("#local").value;
    const desc = document.querySelector("#descricao").value;

    const numero = "5521975247721"; // Número da vidraçaria

    const mensagem =
        `Olá, gostaria de solicitar um orçamento.%0A` +
        `Nome: ${nome}%0A` +
        `Telefone: ${telefone}%0A` +
        `Serviço: ${servico}%0A` +
        `Local: ${local}%0A` +
        `Descrição: ${desc}`;

    document.querySelector("#btnWhats").href =
        `https://wa.me/${numero}?text=${mensagem}`;
});
