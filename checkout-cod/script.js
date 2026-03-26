document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const qtyInput = document.querySelector('.qty-selector input');
    const plusBtn = document.querySelector('.qty-btn.plus');
    const minusBtn = document.querySelector('.qty-btn.minus');
    const subtotalVal = document.querySelector('.subtotal-val');
    const totalPriceVal = document.querySelector('.total-price');
    const btnPriceVal = document.querySelector('.btn-price');
    const quantityTag = document.querySelector('.quantity-tag');
    const checkoutForm = document.getElementById('checkout-form');
    
    const UNIT_PRICE = 165000;
    const WHATSAPP_NUMBER = "559192470496";

    // Format Currency
    const formatCurrency = (amount) => {
        return '$' + amount.toLocaleString('es-CO', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // Update UI Prices
    const updateUI = (quantity) => {
        const total = quantity * UNIT_PRICE;
        const formatted = formatCurrency(total);
        
        subtotalVal.textContent = formatted;
        totalPriceVal.textContent = formatted;
        btnPriceVal.textContent = formatted;
        quantityTag.textContent = quantity;
        
        // Add subtle animation scale effect
        [totalPriceVal, quantityTag].forEach(el => {
            el.style.transform = 'scale(1.1)';
            setTimeout(() => el.style.transform = 'scale(1)', 200);
        });
    };

    // Quantity Controls
    plusBtn.addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        qtyInput.value = ++val;
        updateUI(val);
    });

    minusBtn.addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        if (val > 1) {
            qtyInput.value = --val;
            updateUI(val);
        }
    });

    // Form Submission
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(checkoutForm);
        const data = Object.fromEntries(formData.entries());
        const productName = document.querySelector('.product-title').textContent;
        const quantity = qtyInput.value;
        
        // Get department text
        const deptSelect = document.getElementById('department');
        const deptName = deptSelect.options[deptSelect.selectedIndex].text;

        const message = `¡Hola CLIENTE! 

Confirmo mi pedido y puedes proceder con el envío. 

Nombre: 
${data.full_name} 

Nombre del Producto: 
${productName} 

Cantidad: 
${quantity} 

Dirección de Entrega: 
${data.address} 

Barrio: 
${data.neighborhood || 'N/A'} 

Departamento: 
${deptName} 

Ciudad: 
${data.city} 

¡Gracias!`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedMessage}`;
        
        // Add loading state to button
        const submitBtn = checkoutForm.querySelector('.order-btn');
        const originalContent = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';

        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalContent;
        }, 800);
    });

    // Close Button Interaction
    document.querySelector('.close-btn').addEventListener('click', () => {
        if (confirm('¿Deseas cerrar el checkout?')) {
            document.querySelector('.checkout-container').style.opacity = '0';
            document.querySelector('.checkout-container').style.transform = 'translateY(20px)';
            setTimeout(() => {
                document.querySelector('.checkout-wrapper').style.display = 'none';
            }, 300);
        }
    });

    // Input interaction effects
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.borderColor = 'var(--primary)';
        });
        input.addEventListener('blur', () => {
            input.parentElement.style.borderColor = 'var(--border)';
        });
    });
});
