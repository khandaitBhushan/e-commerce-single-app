function getCartCount() {
            let cart = JSON.parse(localStorage.getItem('cart') || '[]');
            document.getElementById('cartCount').innerText = cart.length;
        }

        function addToCart(name) {
            let cart = JSON.parse(localStorage.getItem('cart') || '[]');
            cart.push(name);
            localStorage.setItem('cart', JSON.stringify(cart));
            getCartCount();
            alert(name + ' added to cart');
        }

        function buyNow() {
            alert('buyed');
        }

        window.onload = getCartCount;