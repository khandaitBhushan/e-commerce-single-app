function loadCart() {
            let cart = JSON.parse(localStorage.getItem('cart') || '[]');
            let list = document.getElementById('cartItems');
            if (cart.length === 0) {
                list.innerHTML = '<li>No items added yet.</li>';
            } else {
                list.innerHTML = '';
                cart.forEach((item, index) => {
                    list.innerHTML += '<li>' + item + ' <button class="remove-item-btn" onclick="removeItem(' + index + ')">Remove</button></li>';
                });
            }
        }

        function removeItem(index) {
            let cart = JSON.parse(localStorage.getItem('cart') || '[]');
            cart.splice(index, 1);
            localStorage.setItem('cart', JSON.stringify(cart));
            loadCart();
        }

        function clearCart() {
            localStorage.removeItem('cart');
            loadCart();
        }

        function checkout() {
            let cart = JSON.parse(localStorage.getItem('cart') || '[]');
            if (cart.length === 0) {
                alert('Cart is empty!');
                return;
            }
            localStorage.removeItem('cart');
            alert('buyed');
            loadCart();
        }

        window.onload = loadCart;