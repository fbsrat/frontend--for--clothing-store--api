let productService;

class ProductService {
    photos = [];
    searchId = 0;

    filter = {
        cat: undefined,
        minPrice: undefined,
        maxPrice: undefined,
        subCategory: undefined,

        queryString: () => {
            const params = new URLSearchParams();

            if (this.filter.cat) {
                params.set("cat", this.filter.cat);
            }

            if (Number(this.filter.minPrice) > 0) {
                params.set("minPrice", this.filter.minPrice);
            }

            if (Number(this.filter.maxPrice) > 0) {
                params.set("maxPrice", this.filter.maxPrice);
            }

            if (this.filter.subCategory) {
                params.set("subCategory", this.filter.subCategory);
            }

            const query = params.toString();
            return query ? `?${query}` : "";
        }
    };

    constructor() {
        this.photosReady = axios.get("./images/products/photos.json")
            .then(response => {
                this.photos = Array.isArray(response.data) ? response.data : [];
            })
            .catch(error => {
                console.warn("Could not load photos.json:", error);
                this.photos = [];
            });
    }

    hasPhoto(photo) {
        return this.photos.includes(photo);
    }

    addCategoryFilter(cat) {
        if (!cat || String(cat) === "0") {
            this.clearCategoryFilter();
        } else {
            this.filter.cat = cat;
        }
    }

    addMinPriceFilter(price) {
        const value = Number(price);

        if (!Number.isFinite(value) || value <= 0) {
            this.clearMinPriceFilter();
        } else {
            this.filter.minPrice = value;
        }
    }

    addMaxPriceFilter(price) {
        const value = Number(price);

        // $0 means no maximum price.
        if (!Number.isFinite(value) || value <= 0) {
            this.clearMaxPriceFilter();
        } else {
            this.filter.maxPrice = value;
        }
    }

    addSubcategoryFilter(subCategory) {
        if (!subCategory) {
            this.clearSubCategoryFilter();
        } else {
            this.filter.subCategory = subCategory;
        }
    }

    clearCategoryFilter() {
        this.filter.cat = undefined;
    }

    clearMinPriceFilter() {
        this.filter.minPrice = undefined;
    }

    clearMaxPriceFilter() {
        this.filter.maxPrice = undefined;
    }

    clearSubCategoryFilter() {
        this.filter.subCategory = undefined;
    }
    async search() {
        const requestId = ++this.searchId;
        const url = config.baseUrl + "/products" + this.filter.queryString();

        try {
            if (!this.shoeCategoryReady) {
                this.shoeCategoryReady = axios.get(config.baseUrl + "/categories")
                    .then(response => {
                        const shoes = response.data.find(category =>
                            category.name.trim().toLowerCase() === "shoes"
                        );
                        return shoes ? String(shoes.categoryId) : null;
                    })
                    .catch(() => null);
            }

            const [response, shoeCategoryId] = await Promise.all([
                axios.get(url),
                this.shoeCategoryReady,
                this.photosReady
            ]);

            if (requestId !== this.searchId) return;
            if (document.querySelector("#main .cart-header")) return;

            const data = { products: response.data };
            const category = document.getElementById("category-select");
            const shoesSelected = category?.selectedOptions[0]?.textContent
                .trim().toLowerCase() === "shoes";

            data.products.forEach(product => {
                const name = (product.name || "").trim().toLowerCase();
                const file = (product.imageUrl || "").trim().split("/").pop();

                if (name === "jean jacket") {
                    product.imageUrl = "jean-jacket.jpg";
                } else if (!file || (this.photos.length && !this.hasPhoto(file))) {
                    product.imageUrl = "no-image.jpg";
                } else {
                    product.imageUrl = file;
                }

                const categoryId = String(product.categoryId ?? "");
                const isShoe = shoesSelected || (shoeCategoryId && categoryId
                    ? categoryId === shoeCategoryId
                    : /\b(shoes?|sneakers?|boots?|sandals?|heels?|flats?|loafers?|flip.flops?|reebok|adidas)\b/i.test(name));

                product.sizeLabel = isShoe ? "Shoe size" : "Size";
                const sizes = isShoe ? ["6", "7", "8", "9"] : ["S", "M", "L", "XL"];
                product.sizes = sizes.map(size => ({ size }));
            });

            templateBuilder.build("product", data, "content", () => {
                document.querySelectorAll("#content .size-picker").forEach(picker => {
                    const category = picker.dataset.categoryId;

                    if (category === "4") {
                        picker.querySelector(".size-choices")?.remove();
                        picker.querySelector(".size-label").textContent = "";
                        return;
                    }
                    if (!["1", "2", "3"].includes(category)) return;

                    const allowed = category === "3"
                        ? ["6", "7","8","9"]
                        : ["S", "M", "L", "XL"];

                    picker.querySelectorAll("button[data-size]").forEach(button => {
                        if (!allowed.includes(button.dataset.size)) {
                            button.remove();
                        }
                    });
                });
                this.enableButtons();
            });
        } catch (error) {
            if (requestId !== this.searchId) return;
            console.error("Searching products failed:", error);
            templateBuilder.append("error", {
                error: "Searching products failed."
            }, "errors");
        }
    }

    selectSize(button) {
        const picker = button.closest(".size-picker");
        const size = button.dataset.size;
        const names = {
            S: "Small (S)",
            M: "Medium (M)",
            L: "Large (L)",
            XL: "Extra large (XL)"
        };

        picker.querySelectorAll(".size-choices button").forEach(option => {
            const active = option === button;
            option.setAttribute("aria-pressed", String(active));
            option.textContent = active ? "✓ " + option.dataset.size : option.dataset.size;
            option.style.backgroundColor = active ? "#382318" : "";
            option.style.color = active ? "#fff" : "";
        });

        picker.querySelector(".size-label").textContent =
            (names[size] || "Shoe size " + size) + " selected";
    }
    enableButtons() {
        const buttons = document.querySelectorAll(".add-button");
        const loggedIn = userService.isLoggedIn();

        buttons.forEach(button => {
            button.classList.toggle("invisible", !loggedIn);
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    productService = new ProductService();
});