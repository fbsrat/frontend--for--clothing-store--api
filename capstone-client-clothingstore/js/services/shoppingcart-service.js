let cartService;

class ShoppingCartService {

    cart = {
        items:[],
        total:0
    };

    async addToCart(productId, button) {
        const size = button?.dataset.size;
        if (!Number.isInteger(productId) || productId <= 0) return;

        const category = button.closest(".product").querySelector(".size-picker").dataset.categoryId;
        if (category !== "4" && !size) return;

        const label = button.closest(".product").querySelector(".size-label");
        const start = button.getBoundingClientRect();

        try {
            const response = await axios.post(
                `${config.baseUrl}/cart/products/${productId}`,
                null,
                { headers: userService.getHeader() }
            );

            this.setCart(response.data, { id: String(productId), size });
            this.updateCartDisplay();
            label.style.color = "#17643c";
            label.textContent = size ? "Added to cart — Size " + size : "Added to cart";
            this.animateAddToCart(start);
        } catch (error) {
            const status = error.response?.status;
            label.style.color = "#b42318";
            label.textContent = status === 401 || status === 403
                ? "Please log in again."
                : "Could not add to cart. Check your cart before retrying.";
            console.error("Add to cart:", error);
        }
    }
    animateAddToCart(start) {
        const cart = document.querySelector("header .cart")
            || document.getElementById("cart-items");

        if (!cart) return;

        const target = cart.getBoundingClientRect();
        const endX = target.left + target.width / 2;
        const endY = target.top + target.height / 2;

        const startX = start ? start.left + start.width / 2 : endX - 120;
        const startY = start ? start.top + start.height / 2 : endY + 100;

        const badge = document.createElement("span");
        badge.textContent = "+1";
        badge.className = "cart-fly";
        badge.style.left = `${startX}px`;
        badge.style.top = `${startY}px`;
        document.body.appendChild(badge);

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            badge.style.left = `${endX}px`;
            badge.style.top = `${endY + 25}px`;
            setTimeout(() => badge.remove(), 900);
            return;
        }

        const animation = badge.animate([
            { left: `${startX}px`, top: `${startY}px`, opacity: 1 },
            { left: `${endX}px`, top: `${endY}px`, opacity: 1 }
        ], {
            duration: 850,
            easing: "ease-in-out"
        });

        animation.onfinish = () => badge.remove();
        animation.oncancel = () => badge.remove();
    }


    setCart(data)
    {
        this.cart = {
            items: [],
            total: 0
        }

        this.cart.total = data.total;

        for (const [key, value] of Object.entries(data.items)) {
            this.cart.items.push(value);
        }
    }

    loadCart()
    {

        const url = `${config.baseUrl}/cart`;

        axios.get(url)
            .then(response => {
                this.setCart(response.data)

                this.updateCartDisplay()

            })
            .catch(error => {

                const data = {
                    error: "Load cart failed."
                };

                templateBuilder.append("error", data, "errors")
            })

    }

    loadCartPage() {
        const main = document.getElementById("main");
        main.innerHTML = "";

        const filterBox = document.createElement("div");
        filterBox.className = "filter-box";
        main.appendChild(filterBox);

        const contentDiv = document.createElement("div");
        contentDiv.id = "content";
        contentDiv.className = "content-form";
        main.appendChild(contentDiv);

        const cartHeader = document.createElement("div");
        cartHeader.className = "cart-header";

        const h1 = document.createElement("h1");
        h1.innerText = "Cart";
        cartHeader.appendChild(h1);
        contentDiv.appendChild(cartHeader);

        // If the bag is empty, show the message and stop here.
        if (this.cart.items.length === 0) {
            const emptyCart = document.createElement("div");
            emptyCart.className = "empty-cart";

            emptyCart.innerHTML = `
    <span class="empty-cart-emoji" aria-hidden="true">🥺</span>
    <p>Your cart is empty.</p>
`;

            contentDiv.appendChild(emptyCart);
            return;
        }

        // If the bag has items, show the products and totals.
        this.cart.items.forEach(item => {
            this.buildItem(item, contentDiv);
        });

        main.appendChild(this.buildCartSummary());

        const footer = document.createElement("div");
        footer.className = "cart-checkout";

        const checkoutButton = document.createElement("button");
        checkoutButton.type = "button";
        checkoutButton.className = "btn btn-success";
        checkoutButton.innerText = "Check out";
        checkoutButton.disabled = this.checkingOut;
        checkoutButton.addEventListener("click", () => this.checkout());

        const clearButton = document.createElement("button");
        clearButton.type = "button";
        clearButton.className = "btn btn-danger";
        clearButton.innerText = "Clear cart";
        clearButton.disabled = this.checkingOut;
        clearButton.addEventListener("click", () => this.clearCart());

        footer.append(checkoutButton, clearButton);
        main.appendChild(footer);
    }
    async checkout() {
        if (this.checkingOut || this.cart.items.length === 0) {
            return;
        }

        this.checkingOut = true;

        const buttons = document.querySelectorAll("#main .cart-checkout button");
        buttons.forEach(button => button.disabled = true);

        try {
            await axios.post(`${config.baseUrl}/orders`);

            this.setCart({ items: {}, total: 0 });
            this.updateCartDisplay();
            this.loadCartPage();

            alert("Order placed successfully!");
        } catch (error) {
            buttons.forEach(button => button.disabled = false);

            alert(error.response?.data?.message ||
                "Checkout failed. Please try again.");
        } finally {
            this.checkingOut = false;
        }
    }

    buildCartSummary() {
        // The server's cart total already includes quantities and discounts.
        const subtotal = Math.round(Number(this.cart.total || 0) * 100);

        // Calculate 5% tax in cents, then round to the nearest cent.
        const tax = Math.round(subtotal * 5 / 100);
        const total = subtotal + tax;

        const money = cents => "$" + (cents / 100).toFixed(2);

        const summary = document.createElement("section");
        summary.className = "cart-summary";

        summary.innerHTML = `
        <div>
            <span>Subtotal</span>
            <span>${money(subtotal)}</span>
        </div>
        <div>
            <span>Tax (5%)</span>
            <span>${money(tax)}</span>
        </div>
        <div class="summary-total">
            <span>Estimated total</span>
            <span>${money(total)}</span>
        </div>
    `;

        return summary;
    }
    buildItem(item, parent)
    {
        let outerDiv = document.createElement("div");
        outerDiv.classList.add("cart-item");

        let div = document.createElement("div");
        outerDiv.appendChild(div);
        let h4 = document.createElement("h4")
        h4.innerText = item.product.name;
        div.appendChild(h4);

        let photoDiv = document.createElement("div");
        photoDiv.classList.add("photo")
        let img = document.createElement("img");

        const fileName = item.product.imageUrl || "no-image.jpg";

        img.alt = item.product.name;
        img.src = `./images/products/${fileName}`;

        img.onerror = () => {
            img.onerror = null;
            img.src = "./images/products/no-image.jpg";
        }

        img.addEventListener("click", () => {
            showImageDetailForm(item.product.name, img.src)
        })
        photoDiv.appendChild(img)
        let priceH4 = document.createElement("h4");
        priceH4.classList.add("price");
        priceH4.innerText = `$${item.product.price}`;
        photoDiv.appendChild(priceH4);
        outerDiv.appendChild(photoDiv);

        let descriptionDiv = document.createElement("div");
        descriptionDiv.innerText = item.product.description;
        outerDiv.appendChild(descriptionDiv);

        let quantityDiv = document.createElement("div")
        quantityDiv.innerText = `Quantity: ${item.quantity}`;
        outerDiv.appendChild(quantityDiv)


        parent.appendChild(outerDiv);
    }

    clearCart()
    {

        const url = `${config.baseUrl}/cart`;

        axios.delete(url)
             .then(response => {
                 this.cart = {
                     items: [],
                     total: 0
                 }

                 this.cart.total = response.data.total;

                 for (const [key, value] of Object.entries(response.data.items)) {
                     this.cart.items.push(value);
                 }

                 this.updateCartDisplay()
                 this.loadCartPage()

             })
             .catch(error => {

                 const data = {
                     error: "Empty cart failed."
                 };

                 templateBuilder.append("error", data, "errors")
             })
    }

    updateCartDisplay()
    {
        try {
            const itemCount = this.cart.items.length;
            const cartControl = document.getElementById("cart-items")

            cartControl.innerText = itemCount;
        }
        catch (e) {

        }
    }
}





document.addEventListener('DOMContentLoaded', () => {
    cartService = new ShoppingCartService();

    if(userService.isLoggedIn())
    {
        cartService.loadCart();
    }

});
