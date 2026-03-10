// 1. Check Shop Hours (Example: 8 AM to 9 PM)
function updateShopStatus() {
    const now = new Date();
    const hour = now.getHours();
    const statusEl = document.getElementById('shop-status');
    
    if (hour >= 8 && hour < 21) {
        statusEl.innerText = "● OPEN NOW - Fast Delivery in Palani";
        statusEl.className = "status-bar open";
    } else {
        statusEl.innerText = "● CLOSED - We will respond tomorrow at 8 AM";
        statusEl.className = "status-bar closed";
    }
}

// 2. Quantity Logic
function changeQty(val) {
    let qtyInput = document.getElementById('qty');
    let current = parseInt(qtyInput.value);
    if (current + val >= 1) {
        qtyInput.value = current + val;
    }
}

// 3. Memory Feature (Local Storage)
window.onload = function() {
    updateShopStatus();
    const savedAddress = localStorage.getItem('userAddress');
    if (savedAddress) {
        document.getElementById('addr').value = savedAddress;
        document.getElementById('saved-msg').style.display = "block";
    }
};

// 4. Handle Order
function processOrder() {
    const type = document.getElementById('water-type').value;
    const qty = document.getElementById('qty').value;
    const addr = document.getElementById('addr').value;

    if (!addr) {
        alert("Please enter delivery address!");
        return;
    }

    // Save address for future
    localStorage.setItem('userAddress', addr);

    const phone = "919659708733";
    const text = `*JS WATER OFFICIAL ORDER*\n` +
                 `--------------------------\n` +
                 `📦 *Product:* ${type}\n` +
                 `🔢 *Quantity:* ${qty}\n` +
                 `📍 *Address:* ${addr}\n` +
                 `--------------------------\n` +
                 `_Sent via JS Smart App_`;

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
}

function callNow() { window.location.href = "tel:9994087966"; }