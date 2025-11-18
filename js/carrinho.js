/*
  =======================================
  CARRINHO.JS - Lógica do Carrinho de Cotação
  =======================================
*/
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. "BANCO DE DADOS" DE SERVIÇOS
    const services = [
        { id: 1, name: "Desenvolvimento Web (JS)", description: "Criação de aplicações web interativas e dinâmicas, como este portfólio.", price: 80 },
        { id: 2, name: "Análise de Dados (Excel/BI)", description: "Análise de dados históricos e criação de relatórios para otimizar estratégias.", price: 40 },
        { id: 3, name: "Gestão de KPIs (Control Desk)", description: "Monitoramento de indicadores de performance e suporte à gestão.", price: 60 },
        { id: 4, name: "Automação de Processos", description: "Identificação de padrões e proposição de melhorias operacionais.", price: 50 }
    ];

    // 2. ESTADO DO CARRINHO
    let cart = [];

    // 3. Seletores do DOM
    const serviceList = document.getElementById("service-list");
    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotalValue = document.getElementById("cart-total-value");
    const cartEmptyMsg = document.querySelector(".cart-empty");

    // 4. FUNÇÃO PARA RENDERIZAR OS SERVIÇOS
    function renderServices() {
        if (!serviceList) { return; }
        serviceList.innerHTML = "";
        services.forEach(service => {
            const serviceHTML = `
                <div class="service-card">
                    <h3>${service.name}</h3>
                    <p>${service.description}</p>
                    <div class="price">${service.price} Horas</div>
                    <button class="add-to-cart-btn" data-id="${service.id}">Adicionar ao Orçamento</button>
                </div>
            `;
            serviceList.innerHTML += serviceHTML;
        });
    }

    // 5. FUNÇÃO PARA ATUALIZAR O VISUAL DO CARRINHO
    function updateCartDisplay() {
        if (!cartItemsContainer) { return; }
        cartItemsContainer.innerHTML = ""; 
        if (cart.length === 0) {
            cartEmptyMsg.style.display = "block";
        } else {
            cartEmptyMsg.style.display = "none";
            cart.forEach(item => {
                const cartItemHTML = `
                    <div class="cart-item">
                        <div class="cart-item-info">
                            <strong>${item.name}</strong>
                            <span>${item.price} Horas</span>
                        </div>
                        <button class="remove-btn" data-id="${item.id}">&times;</button>
                    </div>
                `;
                cartItemsContainer.innerHTML += cartItemHTML;
            });
        }
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        cartTotalValue.innerText = total;
    }

    // 6. FUNÇÕES DE LÓGICA DO CARRINHO
    function addToCart(serviceId) {
        const serviceToAdd = services.find(service => service.id === serviceId);
        cart.push(serviceToAdd);
        updateCartDisplay();
    }
    function removeFromCart(serviceId) {
        cart = cart.filter(item => item.id !== serviceId);
        updateCartDisplay();
    }

    // 7. "ESCUTADORES" DE EVENTOS
    if (serviceList) {
        serviceList.addEventListener("click", (event) => {
            if (event.target.classList.contains("add-to-cart-btn")) {
                const id = parseInt(event.target.dataset.id);
                addToCart(id);
            }
        });
    }
    if (cartItemsContainer) {
        cartItemsContainer.addEventListener("click", (event) => {
            if (event.target.classList.contains("remove-btn")) {
                const id = parseInt(event.target.dataset.id);
                removeFromCart(id);
            }
        });
    }

    // 8. INICIALIZAÇÃO
    renderServices(); 
    updateCartDisplay();
});

/*
  =======================================
  CONFIGURAÇÃO DAS PARTÍCULAS (Versão Sutil/Escura)
  =======================================
*/
// (Este código ativa o fundo que você quer)
if (typeof particlesJS === 'function') {
    particlesJS("particles-js", {
      "particles": {
        "number": { "value": 60, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": "#666666" }, /* <-- Cor cinza */
        "shape": { "type": "circle" },
        "opacity": { "value": 0.3 }, /* <-- Mais transparente */
        "size": { "value": 3, "random": true },
        "line_linked": {
          "enable": true,
          "distance": 150,
          "color": "#666666", /* <-- Cor cinza */
          "opacity": 1.5, /* <-- Linhas mais transparentes */
          "width": 1
        },
        "move": { "enable": true, "speed": 2 }, /* Mais lento */
      },
      "interactivity": {
        "events": {
          "onhover": { "enable": true, "mode": "grab" },
          "onclick": { "enable": false },
          "resize": true
        },
        "modes": {
          "grab": { "distance": 140, "line_linked": { "opacity": 0.5 } }
        }
      },
      "retina_detect": true
    });
}