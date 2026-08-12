import { Products } from "./products.js";
let Cart = JSON.parse(localStorage.getItem("Cart")) || [];
console.log(Products[0].imageUrl);
let cat = [];
function loadProductsHTML(Products) {
  let ph = "";
  Products.forEach((product) => {
    ph += ` <div class="product border border-rounded border-shadow rounded shadow m-5 col-3"
         style="height:500px; width:200px">
         <div style="height:256px; width:176px;">
       <img src="${product.imageUrl}" alt="product-image"
       class="img-thumbnail mt-2">
       </div>
       <br>
       <p class="text-secondary m-0">${product.brand}</p>
       <p class="mb-2 text-wrap">${product.name}</p>
       <p class="m-0">${product.rating}◆</p>
       <p class="fw-light m-0">${product.unit}</p>
       <span class="fw-bold">₹${product.price}</span><span style="text-decoration: line-through;">₹${product.mrp}</span>
       <button data-id="${product.id}" type="button" class=" js-add-to-cart btn btn-outline-danger w-100 my-2">Add</button>
         </div>`;
  });

  document.querySelector(".container").innerHTML = `${ph}`;
}
loadProductsHTML(Products);
function loadProductsCategory() {
  let ch = "";
  Products.forEach((product) => {
    if (!cat.includes(product.category)) {
      cat.push(product.category);
    }
  });
  cat.forEach((category) => {
    ch += ` <li><button class="dropdown-item js-btn" data-cat="${category}" >${category}</button></li>`;
  });
  document.querySelector(".js-dp").innerHTML = `
${ch}`;
}
loadProductsCategory();
console.log(cat);
let btn = document.querySelectorAll(".js-btn");
btn.forEach((button) => {
  button.addEventListener("click", () => {
    let categ = button.dataset.cat;
    let tempProduct = [];
    Products.forEach((product) => {
      if (product.category == categ) {
        tempProduct.push(product);
      }
    });
    console.log(tempProduct);
    loadProductsHTML(tempProduct);
  });
});
let cartbtns = document.querySelectorAll(".js-add-to-cart");
cartbtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    let pid = btn.dataset.id;
    let mp;
    Cart.forEach((product) => {
      if (pid == product.itemId) {
        mp = product;
      }
    });
    if (!mp) {
      Cart.push({
        itemId: pid,
        quantity: 1,
      });
    } else {
      mp.quantity++;
    }
    updateCartQuan();
    console.log(Cart);
    localStorage.setItem("Cart", JSON.stringify(Cart));
  });
});
document.querySelector(".js-items-btn").addEventListener("click", () => {
  window.location.href = "cart.html";
});
function updateCartQuan() {
  let cq = 0;
  Cart.forEach((item) => {
    cq += item.quantity;
  });
  document.querySelector(".js-items-btn").innerHTML = `${cq} items`;
}
updateCartQuan();
document.querySelector("input").addEventListener("keydown", (event) => {
  if (event.key == "Enter") {
    let v = document.querySelector("input").value;
    let newproduct = Products.filter((product) => {
      let n = product.name.length;
      for (let i = 0; i < n; i++) {
        for (let j = i + 2; j <= n; j++) {
          if (product.name.toLowerCase().slice(i, j)==v.toLowerCase()) {
            return true;
          }
        }
      }
      return false;
    });
    loadProductsHTML(newproduct);
  }
});
