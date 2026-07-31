const grid = document.getElementById('mainGrid');

function render() {
    grid.innerHTML = PRODUCTS.map(p => `
        <div class="card">
            <div class="thumb"><img src="${p.img}" alt="furniture"></div>
            <div class="p-name">${p.name}</div>
            <div class="stars">★★★★★</div>
            <div class="p-price">$${p.price}</div>
        </div>
    `).join('');
}

render();