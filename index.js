
const WHATSAPP_NUMBER = "5538999235946";

const CATEGORIES = [
    { id: 'brincos', label: 'Brincos', icon: 'fa-gem' },
    { id: 'colares', label: 'Colares', icon: 'fa-necklace' },
    { id: 'pulseiras', label: 'Pulseiras', icon: 'fa-hand-sparkles' },
    { id: 'aneis', label: 'Anéis', icon: 'fa-ring' },
    { id: 'correntes', label: 'Correntes', icon: 'fa-link' },
    { id: 'conjuntos', label: 'Conjuntos', icon: 'fa-box-open' },
    { id: 'pulseiras-masculinas', label: 'Masculino', icon: 'fa-mars' },
    { id: 'relogios', label: 'Relógios', icon: 'fa-clock' },
];

const PRODUCTS = [
    { id: 101, name: "Brincos Coração Prata", price: 45.00, category: "brincos", badge: "Mais Vendido", img: "assets/img/brincos/brinc01.jpg" },
    { id: 102, name: "Argola Cravejada", price: 89.90, category: "brincos", img: "assets/img/brincos/brinc02.jpg" },
    { id: 301, name: "Choker Coração Passante", price: 60.00, category: "colares", badge: "Tendência", img: "assets/img/colares/cola01.jpg" },
    { id: 302, name: "Colar Dupla Florzinha", price: 60.00, category: "colares", img: "assets/img/colares/cola02.jpg" },
    { id: 303, name: "Colar Coração Liso", price: 60.00, category: "colares", img: "assets/img/colares/cola03.jpg" },
    { id: 401, name: "Anel Coração Vazado", price: 50.00, category: "aneis", badge: "Clássico", img: "assets/img/anel/ane01.jpg" },
    { id: 501, name: "Conjunto Gota", price: 90.00, category: "conjuntos", badge: "Presente Ideal", img: "assets/img/conjunto/con01.jpg" },
    { id: 701, name: "Pulseira Três Pontos de Luz", price: 50.00, category: "pulseiras", img: "assets/img/pulseiras/pul01.jpg" },
    { id: 801, name: "Pulseira Grumet 3 em 1", price: 130.00, category: "pulseiras-masculinas", badge: "Premium", img: "assets/img/pulseiramasc/puM01.jpg" },
    { id: 901, name: "Relógio Digital Vintage", price: 189.90, category: "relogios", img: "assets/img/relogiouni/reu01.jpg" }
];

let cart = JSON.parse(localStorage.getItem('janmily_cart_vanilla')) || [];

// --- ESTADO ---
function updateCart() {
    localStorage.setItem('janmily_cart_vanilla', JSON.stringify(cart));
    renderCartUI();
}

function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCart();
    toggleCart(true);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity = Math.max(1, item.quantity + delta);
        updateCart();
    }
}

// --- UI HELPERS ---
function formatPrice(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function toggleCart(show) {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (show) {
        sidebar.classList.add('cart-open');
        overlay.classList.remove('hidden');
        document.body.classList.add('modal-active');
    } else {
        sidebar.classList.remove('cart-open');
        overlay.classList.add('hidden');
        document.body.classList.remove('modal-active');
    }
}

// --- RENDERS ---
function renderCartUI() {
    const counter = document.getElementById('cart-counter');
    const container = document.getElementById('cart-items');
    const footer = document.getElementById('cart-footer');
    const totalEl = document.getElementById('cart-total');
    
    const count = cart.reduce((acc, i) => acc + i.quantity, 0);
    const total = cart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
    
    counter.textContent = count;
    counter.classList.toggle('hidden', count === 0);
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center py-20 text-center">
                <i class="fas fa-shopping-cart text-5xl text-gray-100 mb-4"></i>
                <p class="text-gray-400">Sua sacola está vazia.</p>
            </div>
        `;
        footer.classList.add('hidden');
    } else {
        container.innerHTML = cart.map(item => `
            <div class="flex gap-4 border-b border-gray-50 pb-6 last:border-0">
                <img src="${item.img}" class="w-20 h-20 rounded-xl object-cover bg-gray-50" onerror="this.src='https://ui-avatars.com/api/?name=Joia&background=fce7f3'">
                <div class="flex-grow">
                    <div class="flex justify-between mb-1">
                        <h4 class="text-sm font-bold text-gray-800">${item.name}</h4>
                        <button onclick="window.removeFromCart(${item.id})" class="text-gray-300 hover:text-red-400 transition-colors"><i class="fas fa-trash-alt text-xs"></i></button>
                    </div>
                    <p class="text-pink-500 font-bold text-sm mb-3">${formatPrice(item.price)}</p>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center border rounded-lg overflow-hidden h-8">
                            <button onclick="window.updateQty(${item.id}, -1)" class="px-2 bg-gray-50 text-xs">-</button>
                            <span class="px-3 text-xs font-bold">${item.quantity}</span>
                            <button onclick="window.updateQty(${item.id}, 1)" class="px-2 bg-gray-50 text-xs">+</button>
                        </div>
                        <span class="text-sm font-bold">${formatPrice(item.price * item.quantity)}</span>
                    </div>
                </div>
            </div>
        `).join('');
        footer.classList.remove('hidden');
        totalEl.textContent = formatPrice(total);
    }
}

function renderHome() {
    const app = document.getElementById('app-content');
    app.innerHTML = `
        <!-- Hero Section -->
        <section class="relative bg-white pt-10 pb-20 overflow-hidden fade-in">
            <div class="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
                <div class="w-full lg:w-1/2 text-center lg:text-left z-10">
                    <div class="inline-block px-4 py-2 bg-pink-50 border border-pink-100 rounded-full mb-6">
                        <span class="text-pink-500 text-xs font-bold tracking-widest uppercase">Coleção Prata 925 — 2025</span>
                    </div>
                    <h1 class="text-5xl md:text-7xl font-serif text-gray-900 leading-[1.1] mb-6">
                        Joias que contam <br /> 
                        <span class="text-pink-400 italic">a sua história.</span>
                    </h1>
                    <p class="text-lg text-gray-500 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                        Descubra o brilho eterno da Prata 925 legítima. Peças desenhadas para realçar sua beleza natural em cada detalhe.
                    </p>
                    <div class="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                        <a href="#conjuntos" class="px-10 py-4 bg-gray-900 text-white rounded-full font-bold shadow-xl shadow-gray-200 hover:scale-105 transition-all">VER COLEÇÃO</a>
                        <a href="#brincos" class="px-10 py-4 bg-white border-2 border-gray-100 text-gray-500 rounded-full font-bold hover:border-pink-200 hover:text-pink-400 transition-all">NAVEGAR</a>
                    </div>
                </div>
                <div class="w-full lg:w-1/2 relative">
                    <div class="relative z-10 aspect-square max-w-[500px] mx-auto">
                        <div class="absolute inset-0 bg-pink-100 rounded-[60px] rotate-6 transform -z-10 animate-pulse"></div>
                        <div class="absolute inset-0 bg-pink-50 rounded-[60px] -rotate-3 transform -z-10"></div>
                        <img src="assets/img/hero.jpg" alt="Joias Janmily" class="w-full h-full object-cover rounded-[60px] shadow-2xl" onerror="this.src='https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=80'">
                    </div>
                </div>
            </div>
        </section>

        <!-- Categories Section -->
        <section class="py-20 bg-white">
            <div class="container mx-auto px-4">
                <div class="text-center mb-16">
                    <h2 class="text-3xl font-serif text-gray-900 mb-4">Explore nossas Joias</h2>
                    <p class="text-gray-400 text-sm tracking-widest uppercase font-bold">Peças em Prata 925 Legitima</p>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
                    ${CATEGORIES.map(c => `
                        <a href="#${c.id}" class="group p-8 bg-gray-50 rounded-[32px] flex flex-col items-center justify-center hover:bg-pink-50 border border-transparent hover:border-pink-100 transition-all duration-300">
                            <i class="fas ${c.icon} text-4xl text-pink-300 mb-6 group-hover:scale-110 group-hover:text-pink-400 transition-transform"></i>
                            <span class="font-bold text-gray-800 tracking-tight">${c.label}</span>
                        </a>
                    `).join('')}
                </div>
            </div>
        </section>

        <!-- Featured Products -->
        <section class="py-20 bg-gray-50">
            <div class="container mx-auto px-4">
                <div class="flex items-end justify-between mb-12">
                    <div>
                        <h2 class="text-3xl font-serif text-gray-900 mb-2">Destaques da Semana</h2>
                        <p class="text-gray-500 text-sm">As joias mais amadas pela nossa comunidade.</p>
                    </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    ${PRODUCTS.slice(0, 4).map(p => renderProductCard(p)).join('')}
                </div>
            </div>
        </section>
    `;
}

function renderCategory(catId) {
    const category = CATEGORIES.find(c => c.id === catId);
    const products = PRODUCTS.filter(p => p.category === catId);
    const app = document.getElementById('app-content');
    
    app.innerHTML = `
        <div class="container mx-auto px-4 py-16 fade-in">
            <nav class="mb-10 text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center gap-2">
                <a href="#home" class="hover:text-pink-400">Início</a>
                <i class="fas fa-chevron-right text-[8px]"></i>
                <span class="text-gray-900">${category ? category.label : 'Produtos'}</span>
            </nav>
            
            <div class="mb-16">
                <h1 class="text-5xl font-serif text-gray-900 mb-4">${category ? category.label : 'Coleção'}</h1>
                <p class="text-gray-500">Explore nossa seleção exclusiva de ${category ? category.label.toLowerCase() : 'peças'} em prata 925 legítima.</p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                ${products.length > 0 ? products.map(p => renderProductCard(p)).join('') : `
                    <div class="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-gray-200">
                        <i class="fas fa-sparkles text-4xl text-pink-100 mb-4"></i>
                        <p class="text-gray-400">Em breve novos modelos aqui.</p>
                    </div>
                `}
            </div>
        </div>
    `;
}

function renderProductCard(p) {
    return `
        <div class="group bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500">
            <div class="relative aspect-square cursor-pointer overflow-hidden bg-gray-50" onclick="window.openModal(${p.id})">
                <img src="${p.img}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" onerror="this.src='https://ui-avatars.com/api/?name=Joia&background=fce7f3'">
                ${p.badge ? `<span class="absolute top-4 left-4 bg-pink-400 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter shadow-sm">${p.badge}</span>` : ''}
            </div>
            <div class="p-6">
                <h3 class="font-bold text-gray-800 mb-1 truncate hover:text-pink-400 transition-colors cursor-pointer" onclick="window.openModal(${p.id})">${p.name}</h3>
                <div class="flex text-yellow-400 text-[10px] mb-4">
                    <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                </div>
                <div class="flex items-center justify-between">
                    <p class="text-xl font-bold text-gray-900">${formatPrice(p.price)}</p>
                    <button onclick="window.addToCart(${p.id})" class="w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-pink-400 transition-all">
                        <i class="fas fa-plus text-sm"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function openModal(productId) {
    const p = PRODUCTS.find(x => x.id === productId);
    const modal = document.getElementById('product-modal');
    const container = document.getElementById('modal-container');
    
    container.innerHTML = `
        <button onclick="window.closeModal()" class="absolute top-6 right-6 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors">&times;</button>
        <div class="w-full md:w-1/2 h-[45vh] md:h-auto bg-gray-50 flex items-center justify-center p-8">
            <img src="${p.img}" class="max-h-full max-w-full object-contain drop-shadow-2xl" onerror="this.src='https://ui-avatars.com/api/?name=Joia&background=fce7f3'">
        </div>
        <div class="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
            <span class="text-[10px] font-bold text-pink-400 uppercase tracking-widest mb-4">${p.category}</span>
            <h2 class="text-3xl font-serif text-gray-900 mb-4">${p.name}</h2>
            <p class="text-3xl font-bold text-gray-900 mb-6">${formatPrice(p.price)}</p>
            <p class="text-gray-500 mb-8 leading-relaxed text-sm">Joia fabricada em Prata 925 legítima. Design exclusivo Janmily que une sofisticação e durabilidade para acompanhar você em todos os momentos.</p>
            <div class="mt-auto">
                <button onclick="window.addToCart(${p.id}); window.closeModal();" class="w-full bg-pink-400 text-white font-bold py-4 rounded-2xl hover:bg-pink-500 transition-all shadow-xl shadow-pink-100 active:scale-95">
                    ADICIONAR À SACOLA
                </button>
            </div>
        </div>
    `;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('modal-active');
}

// --- ROTEAMENTO E SETUP ---
function handleRouting() {
    const hash = window.location.hash.replace('#', '') || 'home';
    if (hash === 'home') {
        renderHome();
    } else {
        renderCategory(hash);
    }
    window.scrollTo(0, 0);
    updateActiveMenu(hash);
}

function updateActiveMenu(hash) {
    document.querySelectorAll('.nav-link').forEach(link => {
        const linkHash = link.getAttribute('href').replace('#', '');
        link.classList.toggle('text-pink-400', linkHash === hash);
    });
}

// Global functions for events
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQty = updateQty;
window.openModal = openModal;
window.closeModal = () => {
    document.getElementById('product-modal').classList.add('hidden');
    document.getElementById('product-modal').classList.remove('flex');
    document.body.classList.remove('modal-active');
};
window.toggleCart = toggleCart;

// Event Listeners
document.getElementById('cart-btn').onclick = () => toggleCart(true);
document.getElementById('close-cart').onclick = () => toggleCart(false);
document.getElementById('cart-overlay').onclick = () => toggleCart(false);
document.getElementById('modal-overlay').onclick = window.closeModal;
document.getElementById('mobile-menu-btn').onclick = () => {
    document.getElementById('mobile-menu').classList.toggle('hidden');
};

document.getElementById('checkout-btn').onclick = () => {
    const total = cart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
    const msg = `Olá Janmily Acessórios! Gostaria de fazer o seguinte pedido:\n\n` + 
                cart.map(i => `• ${i.name} (${i.quantity}x) - ${formatPrice(i.price * i.quantity)}`).join('\n') + 
                `\n\nTotal: ${formatPrice(total)}\n\nComo posso realizar o pagamento?`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
};

// Initial Setup
const desktopMenu = document.getElementById('desktop-menu');
const mobileMenu = document.getElementById('mobile-menu');
const footerMenu = document.getElementById('footer-menu');

const menuHTML = `
    <a href="#home" class="nav-link px-4 py-2 text-sm font-medium text-gray-600 hover:text-pink-400 transition-colors">Início</a>
    ${CATEGORIES.map(c => `<a href="#${c.id}" class="nav-link px-4 py-2 text-sm font-medium text-gray-600 hover:text-pink-400 transition-colors">${c.label}</a>`).join('')}
`;

desktopMenu.innerHTML = menuHTML;
mobileMenu.innerHTML = menuHTML;
footerMenu.innerHTML = CATEGORIES.slice(0, 5).map(c => `<li><a href="#${c.id}" class="hover:text-white transition-colors">${c.label}</a></li>`).join('');

window.onhashchange = handleRouting;
handleRouting();
updateCart();
