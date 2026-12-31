
# 🛍️ Clothing Store | Frontend

👗 Shoppers can browse clothes and shoes.

📏 They can choose a size before adding an item to their cart.

🛒 They can check their cart and place an order.

🔗 The website uses my [Clothing Store API](https://github.com/fbsrat/clothing-store-api/tree/master) to load products, sign users in, save carts, and place orders.

---

## ✨ What shoppers can do

### 🔍 Browse the catalog

- 🏷️ Choose a category, such as **Shoes**, to see only those products.

- 🎨 Choose a color, such as **Blue**, to narrow the list.

- 💵 Use the price sliders to set the lowest and highest prices you want to see.

- 📸 Click a product photo to see a larger version.

- 👕 Read the description and price below the photo.

#### 🔄 How to see all products again

- Select **Show All** under **Category**.

- Select **Show All** under **Color**.

- Set **Minimum Price** to **$0**.

- Set **Maximum Price** to **$0**.

- 💡 A maximum of **$0** means there is no price limit.

### 📏 Choose a size

- 👚 Clothes come in **S** (Small), **M** (Medium), **L** (Large), and **XL** (Extra Large).

- 👟 Shoes come in sizes **6, 7, 8, and 9**.

- 📏 Look for the size buttons below the product description.

- ✅ Click a size to turn its button brown.

- 💬 For example, clicking **M** displays **You selected Medium.**

- 🔄 Click another size to change your choice.

- 🛒 Choosing a size does not add the item to your cart.

- ⚠️ If you click **Add to Cart** without a size, you’ll see **Please select a size first.**

- ➕ Choose a size and click **Add to Cart** again.

### 👤 Sign in and shop

- 🔐 Click **login** in the top menu.

- 👤 Enter your username and password.

- ✅ Click **Login**.

- 🪪 Open **Profile** to update your contact and shipping information.

- 📏 Choose a size for the item you want.

- ➕ Click **Add to Cart**.

- 💬 If you chose Medium, the card will say **Added to cart — Size M**.

- ✨ A small animation moves toward the cart icon.

### 🛒 Review your cart

- 🔍 Click **View Cart**.

- 🔢 Check the quantity to see how many of each item you added.

- 💵 The **subtotal** is the cost of your items before tax.

- 🧮 The website estimates tax at **5%** of the subtotal.

- 🧾 The **estimated total** includes the subtotal and tax.

- 💡 For example, a $40 subtotal plus $2 in tax gives you an estimated total of $42.

- 📦 Click **Check out** to place your order.

- 🧹 If you want to remove everything instead, click **Clear cart**.

- 🥺 An empty cart shows a bouncing emoji.

- 💬 The message reads **Your cart is empty.**

> 📌 **Does the cart save my size?**
>
> The product card shows the size you picked.
>
> The website sends the product ID to the server, but it does not send the size.
>
> The cart and order save the product and quantity, not the size.
>
> For example, adding the same hoodie in **S** and **M** gives you one cart entry with a quantity of **2**.

---

## 🛠️ Tools and technologies

- 🌐 **HTML** — Organizes the page into sections like the header, filters, and product cards.

- 🎨 **CSS and Bootstrap** — Style the colors, buttons, and layout.

- ⚡ **JavaScript** — Handles clicks, updates the cart, and runs animations.

- 🧩 **Mustache** — Fills each product card with its name, photo, price, and description.

- 🔌 **Axios** — Requests data from the server and sends cart updates.

- 🔑 **JWT** — A sign-in token that tells the server which customer is making a request.

- 💻 **IntelliJ IDEA** — Lets you edit the project and open it in a browser.

---

## 🚀 Run the website locally

### 1. 📂 Open the project

- 💻 Open a terminal in the folder where you want to keep the project.

- 📥 Run these commands to download the project and enter the website folder:

```bash
git clone https://github.com/fbsrat/frontend--for--clothing-store--api.git
cd frontend--for--clothing-store--api/capstone-client-clothingstore
```

- 📂 In IntelliJ IDEA, open the `capstone-client-clothingstore` folder.

### 2. 🔌 Start the backend

The website needs the backend to load products and save your cart.

- 🐬 Start MySQL, which stores the shop’s data.

- ▶️ Follow the [Clothing Store API setup instructions](https://github.com/fbsrat/clothing-store-api/tree/master) to start the backend.

- 🔍 Open [http://localhost:8080/products](http://localhost:8080/products) in your browser.

- ✅ You should see a list of products in JSON format.

- 💡 Look for product names and prices in the text.

- ⚙️ Open `js/config.js` and check that the address matches your running backend:

```javascript
const config = {
    baseUrl: 'http://localhost:8080'
}
```

### 3. 🧵 Check the size files

- 🔍 Open `index.html` in IntelliJ.

- 📄 Find the two lines that contain `product-sizes`.

- ✏️ Replace those lines with the ones below.

- 💡 The filenames use `product-size` without an **s** at the end.

```html
<link rel="stylesheet" href="css/product-size.css">
<script src="js/product-size.js"></script>
```

- 💾 Save your changes.

### 4. ▶️ Open the storefront

- 🌐 Right-click `index.html` in IntelliJ.

- ▶️ Choose **Open in Browser**.

- 💡 Use the browser address that starts with `http://localhost`, not `file://`.

- 📄 The website needs a local web server to load its HTML templates.

- 🎬 Click the opening animation or press **Esc** to skip it.

- ✅ Look for product photos, prices, and size buttons on the homepage.

---

## 📁 Project structure

This tree shows the main files and folders in the frontend project.

```text
capstone-client-clothingstore/
├── index.html
├── css/
│   ├── homepage.css
│   ├── main.css
│   ├── product-size.css
│   └── lib/
├── images/
│   ├── clothing-store-satin.png
│   ├── logo.svg
│   └── products/
│       ├── photos.json
│       └── no-image.jpg
├── js/
│   ├── application.js
│   ├── config.js
│   ├── filter.js
│   ├── product-size.js
│   ├── store-intro.js
│   ├── template-builder.js
│   ├── lib/
│   └── services/
│       ├── categories-service.js
│       ├── products-service.js
│       ├── profile-service.js
│       ├── shoppingcart-service.js
│       └── user-service.js
└── templates/
    ├── header.html
    ├── home.html
    ├── image-detail.html
    ├── login-form.html
    ├── product.html
    └── profile.html
```

### 🗺️ Where to make changes

- 🎨 **Change the page layout or colors:** `css/homepage.css` and `css/main.css`.

- 🔍 **Change the filters:** `templates/home.html`.

- 👗 **Change the product cards or size options:** `templates/product.html`.

- 📏 **Change the size button colors or spacing:** `css/product-size.css`.

- 🛍️ **Change how products load or which photo appears:** `js/services/products-service.js`.

- 🛒 **Change the cart, totals, or checkout:** `js/services/shoppingcart-service.js`.

- 📷 **Add a product photo:** Put the file in `images/products/`.

- 📄 **Update the photo list:** Add the filename to `images/products/photos.json`.

---

## 🧪 Quick checks

- 🔎 Choose **Shoes** under **Category**.

- 👟 Check that the cards show only **6, 7, 8, 9**.

- 👚 Choose a top or a pair of pants.

- 📏 Check that the card shows only **S, M, L, XL**.

### 🧪 Check size selection and Add to Cart

- 👤 Sign in.

- 👕 Find a clothing product, such as a hoodie.

- 🔢 Note the number beside the cart icon before you start.

- 🛑 Click **Add to Cart** without choosing a size.

- 💬 The product card should display **Please select a size first.**

- 🛒 The cart should stay unchanged.

- 👕 Click **M** to select Medium.

- ✅ The **M** button should turn brown.

- 💬 The card should display **You selected Medium.**

- 🔄 You can choose another size without adding anything to the cart.

- ➕ Click **Add to Cart** after choosing your size.

- 🎉 If you kept **M** selected, the card should display **Added to cart — Size M**.

- 🔍 Open **View Cart**.

- 🛍️ If the product was not in your cart, it should now appear.

- 🔢 If the product was already in your cart, its quantity should increase by one.

> 📌 The website shows your size on the product card.
>
> The backend does not save it in the cart or order.

### 🔄 Check the saved cart

- 🔄 Reload the page.

- 🛒 Open **View Cart**.

- ✅ Check that the product and quantity are still there.

---

## 💡 Troubleshooting

### 📭 No products appear

- 🔍 Open [http://localhost:8080/products](http://localhost:8080/products).

- ▶️ If the page won’t open, check that the backend is running.

- ⚙️ If the backend uses a different port, update the address in `js/config.js`.

### 🖼️ A photo is missing

- 📄 Find the product’s `imageUrl` in the product list.

- 📷 Check that the same filename exists in `images/products/`.

- 📝 Check that the filename is also listed in `photos.json`.

- 💡 For example, `gray-hoodie.jpg` must match the spelling and file extension in all three places.

### 📏 The size buttons are missing

- 🔍 Check the two filenames in Step 3.

- 💾 Save `index.html`.

- 🔄 Press **Ctrl + Shift + R** in Chrome on Windows to reload the page.

### 🔐 The cart is empty or unavailable

- 👤 Check that you signed in with the same account you used to add the item.

- 🔑 If the website asks you to sign in again, log in and reopen **View Cart**.

---<img width="1829" height="996" alt="Screenshot (198)" src="https://github.com/user-attachments/assets/df08152a-79c9-40b4-917b-00d94ccadb81" />

<img width="1808" height="969" alt="Screenshot (200)" src="https://github.com/user-attachments/assets/fc022bde-bc6f-4901-bce9-e6c46284bef6" />

<img width="1810" height="982" alt="Screenshot (199)" src="https://github.com/user-attachments/assets/478edd2f-e6ca-4022-84fb-53b3005c95bb" />


<img width="1825" height="993" alt="Screenshot (209)" src="https://github.com/user-attachments/assets/209918d7-d13e-4777-a793-380456c06283" />


<img width="1817" height="996" alt="Screenshot (201)" src="https://github.com/user-attachments/assets/ced49d9b-8bc4-4084-9efc-d533c42a9397" />


<img width="1803" height="986" alt="Screenshot (202)" src="https://github.com/user-attachments/assets/80db0fd2-ac6d-4e17-bd32-f6a0be6e60d5" />



