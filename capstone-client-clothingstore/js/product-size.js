let shoeCategoryId = null;

function showProductSizes(products = []) {
    const cards = document.querySelectorAll("#main .product");
    const category = document.getElementById("category-select");
    const selectedCategory = category?.selectedOptions[0]?.textContent
        .trim().toLowerCase();

    function updateSizes() {
        cards.forEach((card, index) => {
            const picker = card.querySelector(".size-picker");
            if (!picker) return;

            const product = products[index];
            const name = product?.name
                || picker.dataset.name
                || card.querySelector("h2, h3, h4:not(.price)")?.textContent
                || "";

            const categoryId = String(
                product?.categoryId ?? picker.dataset.categoryId ?? ""
            );

            let shoes;

            if (selectedCategory === "shoes") {
                shoes = true;
            } else if (shoeCategoryId !== null && categoryId) {
                shoes = categoryId === shoeCategoryId;
            } else {
                shoes = /\b(shoes?|sneakers?|boots?|sandals?|heels?|flats?|loafers?|flip.flops?|reebok|adidas)\b/i.test(name);
            }

            setSizeChoices(picker, shoes);
        });
    }

    updateSizes();

    if (shoeCategoryId !== null || cards.length === 0) return;

    categoryService.getAllCategories(categories => {
        const shoeCategory = categories.find(category =>
            category.name.trim().toLowerCase() === "shoes"
        );

        if (!shoeCategory) return;

        shoeCategoryId = String(shoeCategory.categoryId);
        updateSizes();
    });
}

function setSizeChoices(picker, shoes) {
    const type = shoes ? "shoes" : "clothing";
    if (picker.dataset.type === type) return;

    const label = picker.firstElementChild;
    const choices = picker.querySelector(".size-choices");

    if (!label || !choices) return;

    picker.dataset.type = type;

    label.classList.add("size-label");
    label.classList.remove("size-confirmation");
    label.setAttribute("aria-live", "polite");
    label.textContent = shoes ? "Shoe size" : "Size";

    const sizes = shoes ? ["6", "7", "8", "9"] : ["S", "M", "L", "XL"];

    const names = {
        S: "Small (S)",
        M: "Medium (M)",
        L: "Large (L)",
        XL: "Extra large (XL)"
    };

    const card = picker.closest(".product");
    const addButton = card?.querySelector(".add-button button, button.add-button");

    if (addButton) {
        addButton.disabled = true;
        delete addButton.dataset.size;
    }

    choices.replaceChildren();

    sizes.forEach(size => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.size = size;
        button.textContent = size;
        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", () => {
            // Move the checkmark to the newly selected size.
            choices.querySelectorAll("button").forEach(option => {
                const selected = option === button;
                option.setAttribute("aria-pressed", String(selected));
                option.textContent = selected
                    ? "✓ " + option.dataset.size
                    : option.dataset.size;
            });

            // Show the confirmation on this product only.
            label.textContent = shoes
                ? `Shoe size ${size} selected`
                : `${names[size]} selected`;

            label.classList.add("size-confirmation");

            if (addButton) {
                addButton.dataset.size = size;
                addButton.disabled = false;
            }
        });

        choices.appendChild(button);
    });

}