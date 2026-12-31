const selectedSizes = new Map();

function showProductSizes(products = []) {
    document.querySelectorAll("#main .product").forEach((card, index) => {
        const picker = card.querySelector(".size-picker");
        const add = card.querySelector(".add-button button, .add-to-cart, button.add-button");
        if (!picker || !add) return;

        const label = picker.querySelector(".size-label");
        const choices = picker.querySelector(".size-choices");
        if (!label || !choices) return;

        const product = products[index];
        const id = Number(picker.dataset.productId || product?.productId);
        const shoes = Number(picker.dataset.categoryId || product?.categoryId) === 3;
        const sizes = shoes ? ["6", "7", "8", "9"] : ["S", "M", "L", "XL"];
        const names = { S: "Small", M: "Medium", L: "Large", XL: "Extra Large" };

        // Keep the selected size when the page updates.
        if (picker.dataset.ready === "yes") return;
        picker.dataset.ready = "yes";
        choices.replaceChildren();

        add.disabled = false;
        add.type = "button";
        delete add.dataset.size;

        sizes.forEach(size => {
            const option = document.createElement("button");
            option.type = "button";
            option.textContent = size;
            option.dataset.size = size;
            option.setAttribute("aria-pressed", "false");

            // Selecting a size does not add the product to the cart.
            option.onclick = () => {
                choices.querySelectorAll("button").forEach(button => {
                    button.setAttribute("aria-pressed", String(button === option));
                });

                selectedSizes.set(String(id), size);
                add.dataset.size = size;
                label.style.color = "#493124";
                label.textContent = "You selected " + (names[size] || "shoe size " + size) + ".";
            };

            choices.appendChild(option);
        });

        // Only Add to Cart sends the request.
        add.onclick = async () => {
            if (add.dataset.busy === "yes") return;

            if (!add.dataset.size || !Number.isInteger(id) || id < 1) {
                label.style.color = "#b42318";
                label.textContent = !add.dataset.size
                    ? "Please select a size first."
                    : "Missing product ID. Check product.html.";
                return;
            }

            add.dataset.busy = "yes";
            try {
                await cartService.addToCart(id, add);
            } catch (error) {
                label.style.color = "#b42318";
                label.textContent = "Could not add to cart. Please check your cart.";
                console.error(error);
            } finally {
                delete add.dataset.busy;
            }
        };
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const main = document.getElementById("main");
    if (!main) return;

    new MutationObserver(() => showProductSizes()).observe(main, {
        childList: true,
        subtree: true
    });
    showProductSizes();
});