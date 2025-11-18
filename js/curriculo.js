/*
  =======================================
  CURRICULO.JS - SCRIPT DE ANIMAÇÕES
  =======================================
*/

// Espera o HTML carregar antes de rodar qualquer animação
document.addEventListener("DOMContentLoaded", () => {

    /*
      =======================================
      ANIMAÇÃO "TYPEWRITER" (Máquina de Escrever)
      =======================================
    */
    
    const subtitle = document.getElementById("cv-subtitle");
    
    if (subtitle) {
        // Usa .textContent para preservar os espaços
        const text = subtitle.textContent; 
        subtitle.innerText = ""; // Limpa o texto para o efeito
        
        const letters = text.split("");
        
        letters.forEach((letter, index) => {
            setTimeout(() => {
                subtitle.innerText += letter;
            }, 75 * index); // 75ms de atraso
        });
    
        // Adiciona o cursor piscante (o CSS faz a animação)
        subtitle.style.borderRight = "3px solid white";
        subtitle.style.animation = "blinkCursor 0.75s step-end infinite";
    
    } else {
        console.warn("Elemento #cv-subtitle não encontrado para animação typewriter.");
    }

    /*
      =======================================
      ANIMAÇÃO DE SCROLL (INTERSECTION OBSERVER)
      =======================================
    */
   
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    };

    const observerOptions = {
        root: null, 
        threshold: 0.1 
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const elementsToAnimate = document.querySelectorAll(".animar");
    
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });

});

/*
  =======================================
  CONFIGURAÇÃO DAS PARTÍCULAS (Versão Clara)
  =======================================
*/
// (Este código fica FORA do "DOMContentLoaded" e ativa o fundo)
if (typeof particlesJS === 'function') {
    particlesJS("particles-js", {
      "particles": {
        "number": {
          "value": 80, // Quantidade
          "density": {
            "enable": true,
            "value_area": 800
          }
        },
        "color": {
          "value": "#ffffff" // <-- COR: Branca
        },
        "shape": {
          "type": "circle"
        },
        "opacity": {
          "value": 0.5, // <-- OPACIDADE: Média
          "random": false
        },
        "size": {
          "value": 3,
          "random": true
        },
        "line_linked": {
          "enable": true,
          "distance": 150,
          "color": "#007bff", // <-- COR: Azul "Dev"
          "opacity": 0.4, // <-- OPACIDADE: Média
          "width": 1
        },
        "move": {
          "enable": true,
          "speed": 3, // Velocidade normal
          "direction": "none",
          "out_mode": "out"
        }
      },
      "interactivity": {
        "detect_on": "canvas",
        "events": {
          "onhover": {
            "enable": true,
            "mode": "grab"
          },
          "onclick": {
            "enable": true, // Ativa o "push" ao clicar
            "mode": "push"
          },
          "resize": true
        },
        "modes": {
          "grab": {
            "distance": 140,
            "line_linked": {
              "opacity": 1
            }
          },
          "push": {
            "particles_nb": 4
          }
        }
      },
      "retina_detect": true
    });
}