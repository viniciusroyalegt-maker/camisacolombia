document.addEventListener('DOMContentLoaded', function() {
    // Image Gallery
    const mainImage = document.getElementById('current-image');
    const imageCounter = document.querySelector('.image-counter');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const thumbnails = document.querySelectorAll('.thumb');

    const images = [
        'assets/images/Foto4.avif',
        'assets/images/Foto5.avif',
        'assets/images/Foto1.png',
        'assets/images/Foto2.png',
        'assets/images/Foto3.png'
    ];

    let currentIndex = 0;

    function updateImage(index) {
        currentIndex = index;
        if (mainImage) {
            mainImage.style.opacity = '0';
            
            setTimeout(() => {
                mainImage.src = images[currentIndex];
                mainImage.style.opacity = '1';
                if (imageCounter) imageCounter.textContent = `${currentIndex + 1} / ${images.length}`;
                
                thumbnails.forEach((thumb, i) => {
                    thumb.classList.toggle('active', i === currentIndex);
                });
            }, 200);
        }
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            let newIndex = (currentIndex === 0) ? images.length - 1 : currentIndex - 1;
            updateImage(newIndex);
        });

        nextBtn.addEventListener('click', () => {
            let newIndex = (currentIndex === images.length - 1) ? 0 : currentIndex + 1;
            updateImage(newIndex);
        });
    }

    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            updateImage(index);
        });
    });

    // Dynamic Price and Quantity Selector
    const qtyInput = document.querySelector('.quantity-selector input');
    const minusBtn = document.querySelector('.qty-btn.minus');
    const plusBtn = document.querySelector('.qty-btn.plus');
    const currentPriceSpan = document.querySelector('.current-price');
    const oldPriceSpan = document.querySelector('.old-price');

    const basePrice = currentPriceSpan ? parseInt(currentPriceSpan.dataset.basePrice) : 89900;
    const baseOldPrice = oldPriceSpan ? parseInt(oldPriceSpan.dataset.baseOldPrice) : 189900;

    function formatCurrency(value) {
        return '$' + value.toLocaleString('es-CO');
    }

    function updatePrice() {
        if (!currentPriceSpan || !oldPriceSpan || !qtyInput) return;
        const qty = parseInt(qtyInput.value) || 1;
        const totalPrice = basePrice * qty;
        const totalOldPrice = baseOldPrice * qty;
        
        currentPriceSpan.textContent = formatCurrency(totalPrice) + ',00';
        oldPriceSpan.textContent = formatCurrency(totalOldPrice) + ',00';
    }

    if (qtyInput && minusBtn && plusBtn) {
        minusBtn.addEventListener('click', () => {
            const val = parseInt(qtyInput.value);
            if (val > 1) {
                qtyInput.value = val - 1;
                updatePrice();
            }
        });

        plusBtn.addEventListener('click', () => {
            const val = parseInt(qtyInput.value);
            qtyInput.value = val + 1;
            updatePrice();
        });

        qtyInput.addEventListener('input', () => {
            if (qtyInput.value < 1) qtyInput.value = 1;
            updatePrice();
        });
    }

    // Cart Logic
    const cartTrigger = document.querySelector('.cart-trigger');
    const cartDrawer = document.querySelector('.cart-drawer');
    const cartOverlay = document.querySelector('.cart-overlay');
    const closeCart = document.querySelector('.close-cart');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartCount = document.querySelector('.cart-count');
    const totalAmount = document.querySelector('.total-amount');
    const addToCartBtn = document.querySelector('.add-to-cart');
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    // Checkout Modal Elements
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckout = document.querySelector('.close-checkout');
    const checkoutItemsContainer = document.getElementById('checkout-items');
    const checkoutSubtotal = document.querySelector('.checkout-subtotal');
    const checkoutTotal = document.querySelector('.checkout-total');
    const checkoutFinalPrice = document.querySelector('.checkout-final-price');
    const checkoutForm = document.getElementById('checkout-form');

    // Initialize cart from LocalStorage
    let cart = JSON.parse(localStorage.getItem('colombia_cart')) || [];

    function saveCart() {
        localStorage.setItem('colombia_cart', JSON.stringify(cart));
    }

    function toggleCart() {
        if (cartDrawer && cartOverlay) {
            cartDrawer.classList.toggle('open');
            cartOverlay.classList.toggle('visible');
        }
    }

    function toggleCheckout() {
        if (checkoutModal) {
            checkoutModal.classList.toggle('active');
            if (checkoutModal.classList.contains('active')) {
                updateCheckoutUI();
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        }
    }

    function updateCheckoutUI() {
        if (!checkoutItemsContainer) return;
        
        checkoutItemsContainer.innerHTML = '';
        let total = 0;

        cart.forEach((item) => {
            total += item.price * item.quantity;
            const itemElement = document.createElement('div');
            itemElement.classList.add('checkout-product-item');
            itemElement.innerHTML = `
                <div class="product-img-wrapper">
                    <img src="${item.image}" alt="${item.name}">
                    <span class="quantity-tag">${item.quantity}</span>
                </div>
                <div class="product-body">
                    <h3 class="product-title">${item.name}</h3>
                    <p class="product-variant">${item.gender} / ${item.size}</p>
                    <span class="unit-price">${formatCurrency(item.price * item.quantity)},00</span>
                </div>
            `;
            checkoutItemsContainer.appendChild(itemElement);
        });

        const formattedTotal = formatCurrency(total) + ',00';
        if (checkoutSubtotal) checkoutSubtotal.textContent = formattedTotal;
        if (checkoutTotal) checkoutTotal.textContent = formattedTotal;
        if (checkoutFinalPrice) checkoutFinalPrice.textContent = formattedTotal;
    }

    function updateCartUI() {
        if (!cartItemsContainer || !cartCount || !totalAmount) return;
        
        cartItemsContainer.innerHTML = '';
        let total = 0;
        let count = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Tu carrito está vacío</p>';
        } else {
            cart.forEach((item, index) => {
                total += item.price * item.quantity;
                count += item.quantity;

                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-item');
                itemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>${item.gender} / ${item.size}</p>
                        <p>${item.quantity} x ${formatCurrency(item.price)},00</p>
                    </div>
                    <button class="remove-item" data-index="${index}"><i class="fa-solid fa-trash"></i></button>
                `;
                cartItemsContainer.appendChild(itemElement);
            });
        }

        cartCount.textContent = count;
        totalAmount.textContent = formatCurrency(total) + ',00';

        // Add event listeners to remove buttons
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.currentTarget.dataset.index;
                cart.splice(index, 1);
                saveCart();
                updateCartUI();
            });
        });
    }

    if (cartTrigger) cartTrigger.addEventListener('click', (e) => { e.preventDefault(); toggleCart(); });
    if (closeCart) closeCart.addEventListener('click', toggleCart);
    if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);
    
    if (checkoutBtn) checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            toggleCart();
            toggleCheckout();
        } else {
            alert('Agregue al menos un producto al carrito');
        }
    });

    if (closeCheckout) closeCheckout.addEventListener('click', toggleCheckout);

    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const WHATSAPP_NUMBER = "559192470496";
            const formData = new FormData(checkoutForm);
            const data = Object.fromEntries(formData.entries());
            
            // Get department text
            const deptSelect = document.getElementById('department');
            const deptName = deptSelect.options[deptSelect.selectedIndex].text;

            let itemsList = cart.map(item => 
                `- ${item.name} (${item.gender} / ${item.size}) x${item.quantity}`
            ).join('\n');

            const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
            const formattedTotal = formatCurrency(total) + ',00';

            const message = `¡Hola! Confirmo mi pedido:

*Productos:*
${itemsList}

*Total a pagar:* ${formattedTotal}

*Datos de Entrega:*
Nombre: ${data.full_name}
WhatsApp: +57 ${data.whatsapp}
Dirección: ${data.address}
Barrio: ${data.neighborhood || 'N/A'}
Departamento: ${deptName}
Ciudad: ${data.city}

¡Gracias!`;

            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`;
            
            // Add loading state to button
            const submitBtn = checkoutForm.querySelector('.order-btn');
            const originalContent = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<div class="btn-content"><i class="fas fa-spinner fa-spin"></i> <span class="btn-text">Procesando...</span></div>';

            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalContent;
                
                // Clear cart after redirect
                cart = [];
                saveCart();
                updateCartUI();
                toggleCheckout();
            }, 800);
        });
    }

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const genderBtn = document.querySelector('.option-group:first-child .option-btn.active');
            const sizeBtn = document.querySelector('.option-group:nth-child(2) .option-btn.active');
            
            const gender = genderBtn ? genderBtn.textContent : 'Masculino';
            const size = sizeBtn ? sizeBtn.textContent : 'S';
            const quantity = qtyInput ? parseInt(qtyInput.value) : 1;

            const item = {
                name: 'NUEVA CAMISETA SELECCION COLOMBIA',
                image: 'assets/images/Foto4.avif',
                price: basePrice,
                gender: gender,
                size: size,
                quantity: quantity
            };

            // Check if item already in cart
            const existingItemIndex = cart.findIndex(i => i.gender === gender && i.size === size);
            if (existingItemIndex > -1) {
                cart[existingItemIndex].quantity += quantity;
            } else {
                cart.push(item);
            }

            saveCart();
            updateCartUI();
            toggleCart();
        });
    }

    // Initialize UI on load
    updateCartUI();

    // Option Buttons
    const optionBtns = document.querySelectorAll('.option-btn');
    optionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const parent = btn.parentElement;
            parent.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Header Scroll Effect
    const header = document.querySelector('.main-header');
    const topBar = document.querySelector('.top-bar');
    window.addEventListener('scroll', () => {
        if (header) {
            if (window.scrollY > 50) {
                header.style.backgroundColor = '#000000';
                if (topBar) topBar.style.display = 'none';
            } else {
                header.style.backgroundColor = '#000000';
                if (topBar) topBar.style.display = 'block';
            }
        }
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
