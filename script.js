let cart = [];

function addToCart(button){
    let name = button.getAttribute('data-name');
    let price = parseInt(button.getAttribute('data-price'));

    let found = cart.find(item => item.name === name);
    if(found){
        found.qty += 1;
        found.total = found.qty * found.price;
    } else {
        cart.push({name: name, price: price, qty: 1, total: price});
    }

    renderCart();
}

function renderCart(){
    let table = document.getElementById('cart-body');
    table.innerHTML = '';

    let total = 0;
    cart.forEach(item => {
        total += item.total;
        table.innerHTML += `
          <tr>
            <td>${item.name}</td>
            <td>
              <button onclick="changeQty('${item.name}', -1)">-</button>
              ${item.qty}
              <button onclick="changeQty('${item.name}', 1)">+</button>
            </td>
            <td>${item.price} Kip</td>
            <td>${item.total} Kip</td>
          </tr>
        `;
    });

    document.getElementById('total').innerText = total + ' Kip';
}

function changeQty(name, delta){
    let found = cart.find(item => item.name === name);
    if(found){
        found.qty += delta;
        if(found.qty <= 0){
            cart = cart.filter(item => item.name !== name);
        } else {
            found.total = found.qty * found.price;
        }
        renderCart();
    }
}


function clearCart(){
    cart = [];                 // ล้าง array cart
    renderCart();              // รีเฟรชตาราง
}
