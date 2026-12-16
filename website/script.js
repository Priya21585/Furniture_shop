const products = [
  {name:"The Sunday Sofa",type:"Living room",price:42999,image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",tag:"BESTSELLER"},
  {name:"Forma Lounge Chair",type:"Accent chairs",price:18999,image:"https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80",tag:"NEW"},
  {name:"Oakline Coffee Table",type:"Tables",price:12499,image:"https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=80",tag:""},
  {name:"Cloud Nine Bed",type:"Bedroom",price:35999,image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",tag:"POPULAR"}
];
let cart = 0;
const grid = document.getElementById("productGrid");
const money = value => "₹" + value.toLocaleString("en-IN");
products.forEach((product,index) => {
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `<div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy">${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}<button class="add-button" aria-label="Add ${product.name} to bag" data-index="${index}">+</button></div><div class="product-info"><div><h3>${product.name}</h3><p>${product.type}</p></div><span class="price">${money(product.price)}</span></div>`;
  grid.appendChild(card);
});
grid.addEventListener("click", event => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  cart++;
  document.getElementById("cartCount").textContent = cart;
  const item = products[Number(button.dataset.index)];
  showToast(`${item.name} added to your bag`);
});
function showToast(message){
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(()=>toast.classList.remove("show"),2200);
}
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click",()=>{
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(open));
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("searchBtn").addEventListener("click",()=>showToast("Product search is coming in the next version."));
document.getElementById("newsletterForm").addEventListener("submit",event=>{
  event.preventDefault();
  document.getElementById("newsletterMessage").textContent="Thanks for joining the FurniCasa list!";
  event.target.reset();
});
