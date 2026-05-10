// --------------------------------------
// FORMULÁRIO
// --------------------------------------

// Pega o formulário pelo ID "formulario"
const formulario = document.getElementById("formulario");


// Adiciona um evento quando o formulário for enviado
formulario.addEventListener("submit", function(event){

    // Impede o formulário de recarregar a página
    event.preventDefault();

    // --------------------------------------
    // PEGANDO OS VALORES DOS CAMPOS
    // --------------------------------------

    // Pega o valor digitado no campo nome
    const nome = document.getElementById("nome").value;

    // Pega o valor digitado no campo email
    const email = document.getElementById("email").value;

    // Pega o valor digitado na mensagem
    const mensagem = document.getElementById("mensagem").value;

    // --------------------------------------
    // VALIDAÇÃO DOS CAMPOS
    // --------------------------------------

    // Verifica se algum campo está vazio
    if(nome === "" || email === "" || mensagem === ""){

        // Mostra mensagem de aviso
        alert("Preencha todos os campos!");

        // Para o código aqui
        return;
    }

    // --------------------------------------
    // VALIDAÇÃO DO EMAIL
    // --------------------------------------

    // Verifica se o email possui @ e .
    if(!email.includes("@") || !email.includes(".")){

        // Mostra aviso
        alert("Digite um e-mail válido!");

        // Para o código
        return;
    }

    // --------------------------------------
    // MENSAGEM DE SUCESSO
    // --------------------------------------

    // Mostra mensagem de sucesso
    alert("Mensagem enviada com sucesso!");

    // --------------------------------------
    // LIMPAR FORMULÁRIO
    // --------------------------------------

    // Limpa todos os campos
    formulario.reset();

});

// --------------------------------------
// TEMA ESCURO
// --------------------------------------

// Pega o botão do tema
const temaBtn = document.getElementById("temaBtn");

// Adiciona evento de clique no botão
temaBtn.addEventListener("click", function(){

    // Adiciona ou remove a classe "dark" no body
    document.body.classList.toggle("escuro");

});