/*
  =======================================
  CHECKIN.JS - LÓGICA DE VALIDAÇÃO
  =======================================
*/

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. ATIVAR PARTÍCULAS (para consistência visual)
    if (typeof particlesJS === 'function') {
        particlesJS("particles-js", {
            "particles": { "number": { "value": 80 }, "color": { "value": "#ffffff" }, "line_linked": { "color": "#007bff", "opacity": 0.4 } /* ... (configuração completa) ... */ },
            "interactivity": { "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" } } }
        });
    }

    // 2. LÓGICA DE VALIDAÇÃO DO FORMULÁRIO
    
    // Seleciona os elementos do formulário
    const form = document.getElementById("checkin-form");
    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const checkinDate = document.getElementById("checkin-date");
    const checkoutDate = document.getElementById("checkout-date");
    const formMessage = document.getElementById("form-message");

    // "Escuta" o evento de envio do formulário
    form.addEventListener("submit", (event) => {
        // PREVINE o envio real da página 
        event.preventDefault(); 
        
        // Limpa mensagens de sucesso/erro anteriores
        formMessage.textContent = "";
        formMessage.className = "";

        // Executa a validação
        let isFormValid = validateInputs();

        if (isFormValid) {
            // Se tudo estiver certo, mostra a mensagem de sucesso
            formMessage.textContent = "Reserva feita com sucesso! Entraremos em contato.";
            formMessage.classList.add("success");
            
            // Limpa o formulário após 2 segundos
            setTimeout(() => {
                form.reset();
                formMessage.textContent = "";
                formMessage.className = "";
                // Limpa os estilos de erro/sucesso dos campos
                document.querySelectorAll('.form-group').forEach(group => {
                    group.className = 'form-group';
                });
            }, 3000);
        }
    });

    // Função principal que checa todos os inputs
    function validateInputs() {
        let isValid = true;
        
        // Remove espaços em branco
        const nomeValue = nome.value.trim();
        const emailValue = email.value.trim();
        const checkinValue = checkinDate.value;
        const checkoutValue = checkoutDate.value;

        // 1. Validação do Nome (Obrigatório)
        if (nomeValue === "") {
            showError(nome, "Nome completo é obrigatório.");
            isValid = false;
        } else {
            showSuccess(nome);
        }

        // 2. Validação do E-mail (Obrigatório e formato)
        if (emailValue === "") {
            showError(email, "E-mail é obrigatório.");
            isValid = false;
        } else if (!isValidEmail(emailValue)) {
            showError(email, "Por favor, insira um e-mail válido.");
            isValid = false;
        } else {
            showSuccess(email);
        }

        // 3. Validação das Datas (Obrigatórias)
        if (checkinValue === "") {
            showError(checkinDate, "Data de check-in é obrigatória.");
            isValid = false;
        } else {
            showSuccess(checkinDate);
        }
        
        if (checkoutValue === "") {
            showError(checkoutDate, "Data de check-out é obrigatória.");
            isValid = false;
        } else {
            showSuccess(checkoutDate);
        }

        // 4. Validação de Lógica de Datas (A mais importante)
        // Só executa se ambas as datas foram preenchidas
        if (checkinValue !== "" && checkoutValue !== "") {
            const dataEntrada = new Date(checkinValue);
            const dataSaida = new Date(checkoutValue);

            if (dataSaida <= dataEntrada) {
                showError(checkoutDate, "Data de check-out deve ser APÓS o check-in.");
                isValid = false;
            }
        }
        
        return isValid;
    }

    // --- Funções Auxiliares ---

    // Mostra a mensagem de erro
    function showError(input, message) {
        const formGroup = input.parentElement; // Pega o <div class="form-group">
        formGroup.className = "form-group error"; // Adiciona a classe 'error'
        
        const errorMessage = formGroup.querySelector(".error-message");
        errorMessage.textContent = message; // Define o texto da mensagem
    }

    // Limpa o erro
    function showSuccess(input) {
        const formGroup = input.parentElement;
        formGroup.className = "form-group"; // Remove a classe 'error'
    }

    // Checa o formato do e-mail com Expressão Regular (Regex)
    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

});