// =======================================
// SHOP EASE - TASK 3
// =======================================

// Welcome Alert
window.onload = function () {

    alert("Welcome to ShopEase - Professional E-Commerce Website");

    fetchProducts();

};

// =======================================
// SHOP NOW BUTTON
// =======================================
function showMessage() {

    alert("🎉 Welcome to ShopEase! Enjoy Shopping.");

    document.getElementById("products").scrollIntoView({

        behavior: "smooth"

    });

}

// =======================================
// TASK 4 - PRODUCTS
// =======================================

let allProducts = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

async function fetchProducts() {

    const loader = document.getElementById("loader");
    const container = document.getElementById("productContainer");

    try {

        const response = await fetch("https://fakestoreapi.com/products");

        allProducts = await response.json();

        loader.style.display = "none";

        displayProducts(allProducts);

    }

    catch(error){

        loader.innerHTML = "Unable to Load Products";

        console.log(error);

    }

}
// =======================================
// TASK 4 - SORTING
// =======================================

function sortProducts(){

    let option = document.getElementById("sortOption").value;

    let products = [...allProducts];

    if(option === "low"){

        products.sort((a,b)=>a.price-b.price);

    }

    else if(option === "high"){

        products.sort((a,b)=>b.price-a.price);

    }

    else if(option === "rating"){

        products.sort((a,b)=>b.rating.rate-a.rating.rate);

    }

    else if(option === "name"){

        products.sort((a,b)=>a.title.localeCompare(b.title));

    }

    displayProducts(products);

}

// =======================================
// ADD TO CART
// =======================================

function addCart(id){

    const product = allProducts.find(item => item.id === id);

    if(!product) return;

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    showToast(product.title + " added to cart!");

}

// =======================================
// UPDATE CART COUNT
// =======================================

function updateCartCount(){

    const cartCount = document.getElementById("cartCount");

    if(cartCount){

        cartCount.innerText = cart.length;

    }

}

// =======================================
// TOAST MESSAGE
// =======================================

function showToast(message){

    let toast = document.querySelector(".toast");

    if(!toast){

        toast = document.createElement("div");

        toast.className = "toast";

        document.body.appendChild(toast);

    }

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}

function displayProducts(products){

    const container = document.getElementById("productContainer");

    container.innerHTML="";

    products.forEach(product=>{

        container.innerHTML+=`

        <div class="product-card fade">

            <img src="${product.image}" alt="${product.title}">

            <h3>${product.title}</h3>

            <p class="price">₹${Math.round(product.price*90)}</p>

            <p class="rating">⭐ ${product.rating.rate}</p>

            <button onclick="addCart(${product.id})">
                Add To Cart
            </button>

        </div>

        `;

    });

}

function searchProducts(){

    let text=document.getElementById("searchInput").value.toLowerCase();

    let filtered=allProducts.filter(product=>

        product.title.toLowerCase().includes(text)

    );

    displayProducts(filtered);

}

function filterProducts(){

    let category=document.getElementById("categoryFilter").value;

    if(category==="all"){

        displayProducts(allProducts);

        return;

    }

    let filtered=allProducts.filter(product=>

        product.category===category

    );

    displayProducts(filtered);

}
// =======================================
// ADD TO CART
// =======================================

function addCart(product){

    alert("🛒 " + product + " added to cart successfully!");

}

// =======================================
// CONTACT FORM
// =======================================

document.getElementById("contactForm").addEventListener("submit",function(event){

event.preventDefault();

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let message=document.getElementById("message").value.trim();

if(name=="" || email=="" || message==""){

alert("Please fill all fields");

return;

}

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){

alert("Enter Valid Email");

return;

}

alert("✅ Thank you! Your message has been sent successfully.");
this.reset();

});

// =======================================
// SHOPPING LIST
// =======================================

function addTask(){

let input=document.getElementById("taskInput");

let list=document.getElementById("taskList");

if(input.value.trim()==""){

alert("Enter Product Name");

return;

}

let li=document.createElement("li");

li.innerHTML=`
${input.value}

<button onclick="removeTask(this)">

Delete

</button>

`;

list.appendChild(li);

input.value="";

}

// =======================================
// DELETE PRODUCT
// =======================================

function removeTask(button){

button.parentElement.remove();

}
// ================================
// Smooth Scroll Animation
// ================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach((section) => {

    observer.observe(section);

});
// ================================
// Navbar Shadow
// ================================

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});
window.addEventListener("DOMContentLoaded", () => {

    updateCartCount();

});