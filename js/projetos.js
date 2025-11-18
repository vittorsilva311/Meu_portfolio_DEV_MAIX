/*
  =======================================
  PROJETOS.JS - Ativação das Partículas
  =======================================
*/
document.addEventListener("DOMContentLoaded", () => {
    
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
});