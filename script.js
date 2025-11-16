// ==================================================================================
// FUNÇÕES GLOBAIS DE NAVEGAÇÃO
// Essas funções precisam ser globais (fora do DOMContentLoaded) para serem chamadas
// pelos botões "onclick" no HTML.
// ==================================================================================

// 1. FUNÇÃO DE NAVEGAÇÃO PARA A PÁGINA DE DETALHES (USADA EM index.html)
function verDetalhes(produtoId) {
    // Redireciona o usuário para detalhes.html, passando o ID do produto na URL
    window.location.href = `detalhes.html?id=${produtoId}`;
}

// 2. FUNÇÃO QUE CARREGA OS DETALHES DO PRODUTO (USADA EM detalhes.html)
// Número do WhatsApp do vendedor
const WHATSAPP_NUMBER = '5517988177764'; 
const JSON_FILE = 'produtos.json'; // Nome do seu arquivo JSON

async function loadProductDetails() {
    // Só executa se estivermos na página de detalhes
    if (document.getElementById('detail-name')) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');

        if (!productId) {
            document.getElementById('detail-name').innerText = "Erro: ID do Produto não especificado.";
            return;
        }

        try {
            // Carrega o arquivo JSON
            const response = await fetch(JSON_FILE);
            if (!response.ok) {
                 throw new Error(`Erro ao carregar o arquivo JSON: ${response.status}`);
            }
            const products = await response.json();

            // Encontra o produto pelo ID
            const product = products.find(p => p.id === productId);

            if (product) {
                // Preenche os elementos da página
                document.getElementById('product-title').innerText = product.nome;
                document.getElementById('detail-name').innerText = product.nome;
                document.getElementById('detail-image').src = product.imagem;
                document.getElementById('detail-image').alt = product.nome;
                document.getElementById('detail-description').innerText = product.descricaoCompleta;

                // Cria a lista de características
                const featuresList = document.getElementById('detail-features');
                featuresList.innerHTML = ''; // Limpa o "Carregando características..."
                product.caracteristicas.forEach(feature => {
                    const li = document.createElement('li');
                    li.innerText = feature;
                    featuresList.appendChild(li);
                });

                // Cria o link do WhatsApp
                const message = `Olá! Tenho interesse no produto: ${product.nome} (ID: ${product.id}). Por favor, gostaria de mais informações.`;
                const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
                document.getElementById('whatsapp-link').href = whatsappLink;

            } else {
                document.getElementById('detail-name').innerText = "Produto não encontrado. Verifique o ID.";
            }

        } catch (error) {
            console.error("Erro fatal ao carregar os dados:", error);
            document.getElementById('detail-name').innerText = "Erro ao carregar os dados do produto.";
        }
    }
}


// ==================================================================================
// FUNÇÕES INICIADAS NO CARREGAMENTO DA PÁGINA
// (Mantenha as funções de Menu e Carrossel aqui)
// ==================================================================================
document.addEventListener('DOMContentLoaded', function() {

    // A função original 'comprar' foi removida, pois agora usamos 'verDetalhes'.
    // Os botões no index.html já foram atualizados para chamar verDetalhes().

    // ================================
    // MENU MOBILE
    // ================================
    const mobileMenu = document.getElementById('mobile-menu');
    const navBar = document.querySelector('.nav-bar'); 
    
    if (mobileMenu && navBar) { 
        mobileMenu.addEventListener('click', () => {
            navBar.classList.toggle('active');
            
            const icon = mobileMenu.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    // ================================
    // CARROSSEL
    // ================================
    const carousel = document.querySelector('.carousel');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const prevBtn = document.querySelector('.carousel-btn.prev');

    if (carousel && nextBtn && prevBtn) {
        const firstCard = carousel.querySelector('.card');
        
        if (firstCard) {
            // Distância de rolagem: Largura do Card + Gap (350px + 30px)
            const cardWidth = firstCard.offsetWidth;
            const gap = 30; 
            const scrollDistance = cardWidth + gap; 

            nextBtn.addEventListener('click', () => {
                carousel.scrollBy({ 
                    left: scrollDistance, 
                    behavior: 'smooth' 
                });
            });
            
            prevBtn.addEventListener('click', () => {
                carousel.scrollBy({ 
                    left: -scrollDistance, 
                    behavior: 'smooth' 
                });
            });

            // Rolagem por arrasto do mouse/touch
            let isDown = false;
            let startX;
            let scrollLeft;

            carousel.addEventListener('mousedown', (e) => {
                isDown = true;
                carousel.classList.add('active-drag');
                startX = e.pageX - carousel.offsetLeft;
                scrollLeft = carousel.scrollLeft;
            });
            carousel.addEventListener('mouseleave', () => {
                isDown = false;
                carousel.classList.remove('active-drag');
            });
            carousel.addEventListener('mouseup', () => {
                isDown = false;
                carousel.classList.remove('active-drag');
            });
            carousel.addEventListener('mousemove', (e) => {
                if(!isDown) return;
                e.preventDefault();
                const x = e.pageX - carousel.offsetLeft;
                const walk = (x - startX) * 2;
                carousel.scrollLeft = scrollLeft - walk;
            });
        }
    }
    
});