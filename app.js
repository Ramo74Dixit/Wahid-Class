const products = [

    {
        id: 1,
        name: "MacBook Pro M3",
        category: "Laptops",
        price: 149999,
        image: "https://placehold.co/500x400?text=MacBook+Pro"
    },

    {
        id: 2,
        name: "Dell XPS 15",
        category: "Laptops",
        price: 134999,
        image: "https://placehold.co/500x400?text=Dell+XPS"
    },

    {
        id: 3,
        name: "iPhone 16 Pro",
        category: "Phones",
        price: 119999,
        image: "https://placehold.co/500x400?text=iPhone+16"
    },

    {
        id: 4,
        name: "Samsung Galaxy S25",
        category: "Phones",
        price: 84999,
        image: "https://placehold.co/500x400?text=Galaxy+S25"
    },

    {
        id: 5,
        name: "Sony WH-1000XM5",
        category: "Headphones",
        price: 29999,
        image: "https://placehold.co/500x400?text=Sony+XM5"
    },

    {
        id: 6,
        name: "AirPods Pro",
        category: "Headphones",
        price: 24999,
        image: "https://placehold.co/500x400?text=AirPods+Pro"
    },

    {
        id: 7,
        name: "Mechanical Keyboard",
        category: "Accessories",
        price: 5999,
        image: "https://placehold.co/500x400?text=Keyboard"
    },

    {
        id: 8,
        name: "Gaming Mouse",
        category: "Accessories",
        price: 2999,
        image: "https://placehold.co/500x400?text=Gaming+Mouse"
    }

];

// Dynamically print these cards 

const productContainer= document.getElementById("productContainer");

function displayProducts(productList){
    productContainer.innerHTML="";
    // if there will be no product
    if(productList.length===0){
        productContainer.innerHTML=`
             <div style="grid-column: 1/-1;text-align: center;padding: 60px 20px;">
        <div style="font-size: 50px;margin-bottom: 15px;">☹️</div>
        <h2 style="margin:0 9 10px 0">No Products Found</h2>
        <p style="color:#6b7280;">Try Changing Your search or Filters</p>
    </div>
        `
        return;
    }
    productList.forEach(function(product){
        const card=document.createElement("div");
        card.style.background="white";
        card.style.border="2px solid #e5e7eb"
        card.style.borderRadius="15px"
        card.style.overflow="hidden"
        card.style.transition="0.3s"

        card.innerHTML=`
          <div style="height="230px;background:#f3f4f6;display:flex;align-items:center;justify-content:center">
            <img src="${product.image}" alt="${product.name}"style="width:80%;height:80%;object-fit:contain">
            </div>
            <div style="padding:20px">
              <p style="color:#6366f1;font-size:12px;font-weight:600;margin:0 0 8px 0">${product.category}</p>
              <h3 style="font-size:18px;font-weight:700;margin:0 0 10px 0">
                 ${product.name}
              </h3>
              <p style="font-size:20px;font-weight:700;margin:0 0 15px 0">
                Rs. ${product.price.toLocaleString("en-IN")}
              </p>
              <button onclick="addToCart(${product.id})" style="width:100%;padding:12px;border:none;background:#111827;color:white;border-radius:8px;cursor:pointer;font-size:14px;font-weight:600">Add to Cart</button>
          </div>
        `
        productContainer.appendChild(card)
    })
}

displayProducts(products);

function addToCart(productId){
    console.log("Product Added:",productId);
}

// Search Functionality 
// Category Filter 
// Price Range 


const searchInput= document.getElementById("searchInput");
const sortSelect=document.getElementById("sortSelect");
const priceRange=document.getElementById("priceRange")
const priceValue=document.getElementById("priceValue");
const categoryButtons=document.querySelectorAll(".categoryBtn");

let selectedCategory="All"

function applyFilters(){
    const searchText=searchInput.value.toLowerCase().trim();

    const maxPrice=Number(priceRange.value);

    let filteredProducts= products.filter(function(product){
        const matchesSearch=product.name.toLowerCase().includes(searchText);
        const matchesCategory=selectedCategory==="All"||product.category===selectedCategory;

        const matchesPrice=product.price <= maxPrice

        return(matchesSearch && matchesCategory && matchesPrice);
    })
    const sortValue=sortSelect.value;
    if(sortValue==="lowToHigh"){
        filteredProducts.sort(function(a,b){
            return a.price-b.price;
        })
    }
    if(sortValue==="highToLow"){
        filteredProducts.sort(function(a,b){
            return b.price-a.price;
        })
    }
    displayProducts(filteredProducts)
}

searchInput.addEventListener("input",function(){
    applyFilters();
})

sortSelect.addEventListener("change",function(){
    applyFilters();
})

priceRange.addEventListener("input",function(){
    const price=Number(priceRange.value);
    priceValue.textContent="Rs."+price.toLocaleString("en-In");
    applyFilters();
})

categoryButtons.forEach(function(button){
     button.addEventListener("click",function(){
        selectedCategory=button.dataset.category;
        categoryButtons.forEach(function(btn){
            btn.style.background="white";
            btn.style.color="black";
            btn.style.border="grey"
        });
        button.style.background="#6366f1";
        button.style.color="white"
        button.style.borderColor="white"
     })
})

displayProducts(products);
