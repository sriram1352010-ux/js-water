function callNow() {
    window.location.href = "tel:9994087966";
}

function sendOrder() {
    const type = document.getElementById('water-type').value;
    const qty = document.getElementById('qty').value;
    const addr = document.getElementById('addr').value;

    if (!addr) {
        alert("Please enter your address for delivery!");
        return;
    }

    const shopPhone = "919659708733"; // Owner's WhatsApp
    
    // Create the "Digital Receipt"
    const message = `*JS WATER ORDER* 🚰\n` +
                    `--------------------------\n` +
                    `*Item:* ${type}\n` +
                    `*Qty:* ${qty}\n` +
                    `*Address:* ${addr}\n` +
                    `--------------------------\n` +
                    `_Please confirm this order_`;

    const wpUrl = `https://wa.me/${shopPhone}?text=${encodeURIComponent(message)}`;
    window.open(wpUrl, '_blank');
}