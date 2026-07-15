// 1. Catálogo de productos (Datos dinámicos en memoria)
const catalog = [
    { id: "p1", name: "Chocó Andino", origin: "Pacto, Pichincha", notes: "Notas a chocolate oscuro, cítricos y panela", price: 9.50 },
    { id: "p2", name: "Loma de los Milagros", origin: "Centro Histórico (Microlote)", notes: "Notas florales, jazmín y durazno", price: 12.00 },
    { id: "p3", name: "Yumbo Intag", origin: "Imbabura", notes: "Cuerpo medio, notas a frutos rojos y miel", price: 8.75 }
];

// Precios de envío por zona de Quito
const shippingRates = {
    centro: { name: "Centro Histórico", price: 1.50 },
    norte: { name: "Norte de Quito", price: 2.50 },
    sur: { name: "Sur de Quito", price: 3.00 },
    valles: { name: "Valles (Cumbayá / Tumbaco)", price: 4.00 }
};

// 2. Elementos del DOM
const catalogContainer = document.getElementById('catalog-container');
const productSelect = document.getElementById('product-select');
const btnCalculate = document.getElementById('btn-calculate');
const invoiceResult = document.getElementById('invoice-result');
const invoiceDetail = document.getElementById('invoice-detail');
const invoiceTotal = document.getElementById('invoice-total');
const whatsappLink = document.getElementById('whatsapp-link');

// 3. Renderizar catálogo de productos dinámicamente
const renderCatalog = () => {
    catalogContainer.innerHTML = '';
    productSelect.innerHTML = '';

    catalog.forEach(({ id, name, origin, notes, price }) => {
        const cardHTML = `
            <div class="card">
                <h3>${name}</h3>
                <p><strong>Origen:</strong> ${origin}</p>
                <p><em>${notes}</em></p>
                <p class="price-tag">$${price.toFixed(2)}</p>
            </div>
        `;
        catalogContainer.insertAdjacentHTML('beforeend', cardHTML);

        const optionHTML = `<option value="${id}">${name} - $${price.toFixed(2)}</option>`;
        productSelect.insertAdjacentHTML('beforeend', optionHTML);
    });
};

// 4. Lógica de cálculo e integración con WhatsApp
const calculateTotal = () => {
    const selectedProductId = productSelect.value;
    const quantity = parseInt(document.getElementById('quantity').value, 10) || 1;
    const selectedZoneKey = document.getElementById('zone-select').value;

    const product = catalog.find(p => p.id === selectedProductId);
    const shipping = shippingRates[selectedZoneKey];

    if (!product || !shipping) return;

    const subtotal = product.price * quantity;
    const total = subtotal + shipping.price;

    invoiceDetail.innerHTML = `
        <strong>${quantity}x</strong> Café ${product.name} ($${subtotal.toFixed(2)})<br>
        <strong>Envío a:</strong> ${shipping.name} ($${shipping.price.toFixed(2)})
    `;
    invoiceTotal.textContent = `$${total.toFixed(2)}`;

    const message = `¡Hola Quito Coffee Roasters! Quisiera pedir:\n` +
                    `- ${quantity} bolsa(s) de café *${product.name}*\n` +
                    `- Zona de envío: *${shipping.name}*\n` +
                    `- *Total a pagar: $${total.toFixed(2)}*`;

    const encodedMessage = encodeURIComponent(message);
    whatsappLink.href = `https://wa.me/593999999999?text=${encodedMessage}`;

    invoiceResult.classList.remove('hidden');
};

// 5. Integración con APIs públicas (Tiempo real)
const fetchLiveData = async () => {
    try {
        const weatherResponse = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-0.2186&longitude=-78.5134&current_weather=true');
        const weatherData = await weatherResponse.json();
        const temp = weatherData.current_weather.temperature;
        document.getElementById('clima-info').textContent = `Quito en este momento: 🌤 ${temp}°C`;
    } catch (error) {
        document.getElementById('clima-info').textContent = `Quito: ☕ ¡Clima perfecto para un café!`;
    }

    try {
        const quoteResponse = await fetch('https://api.adviceslip.com/advice');
        const quoteData = await quoteResponse.json();
        const advice = quoteData.slip.advice;
        document.getElementById('frase-info').textContent = `"${advice}"`;
    } catch (error) {
        document.getElementById('frase-info').textContent = `"El buen café se comparte con buenas ideas."`;
    }
};

btnCalculate.addEventListener('click', calculateTotal);

document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    fetchLiveData();
});
