// Espera o DOM carregar para garantir que os elementos existem
document.addEventListener("DOMContentLoaded", function() {

    // Garante que só vamos rodar este código se o display da calculadora existir
    const display = document.getElementById("display");
    if (!display) {
        return; // Sai do script se não estiver na página da calculadora
    }

    const buttons = document.querySelectorAll(".btn");
    let currentInput = "0"; 
    let shouldResetDisplay = false; 

    function updateDisplay() {
        display.innerText = currentInput;
    }

    function handleButtonClick(event) {
        const value = event.target.dataset.value;

        if (value === "C") {
            currentInput = "0";
            shouldResetDisplay = false;
        } else if (value === "=") {
            try {
                let result = eval(currentInput);
                currentInput = String(result);
                shouldResetDisplay = true;
            } catch (error) {
                currentInput = "Erro";
                shouldResetDisplay = true;
            }
        } else if (isOperator(value)) {
            if (currentInput === "0" || currentInput === "Erro") {
                return;
            }
            currentInput += value;
            shouldResetDisplay = false;
        } else {
            if (currentInput === "0" || shouldResetDisplay) {
                currentInput = value;
                shouldResetDisplay = false;
            } else {
                currentInput += value;
            }
        }
        updateDisplay();
    }

    function isOperator(value) {
        return value === "+" || value === "-" || value === "*" || value === "/";
    }

    buttons.forEach(button => {
        button.addEventListener("click", handleButtonClick);
    });

    updateDisplay();
});
/*
  =======================================
  CONFIGURAÇÃO DAS PARTÍCULAS DE FUNDO
  (Adicionado para esta página)
  =======================================
*/

// 'particlesJS' é a função da biblioteca que carreguei no HTML
particlesJS("particles-js", {
  "particles": {
    "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
    "color": { "value": "#ffffff" },
    "shape": { "type": "circle" },
    "opacity": { "value": 0.5, "random": false },
    "size": { "value": 3, "random": true },
    "line_linked": {
      "enable": true,
      "distance": 150,
      "color": "#007bff", // Cor da linha (azul "dev")
      "opacity": 0.4,
      "width": 1
    },
    "move": { "enable": true, "speed": 3, "direction": "none", "out_mode": "out" }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": { "enable": true, "mode": "grab" },
      "onclick": { "enable": true, "mode": "push" },
      "resize": true
    },
    "modes": {
      "grab": { "distance": 140, "line_linked": { "opacity": 1 } },
      "push": { "particles_nb": 4 }
    }
  },
  "retina_detect": true
});