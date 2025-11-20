// Product list
const products = [
  { id: 1, name: "Headset", price: 32 },
  { id: 2, name: "Durag", price: 15 },
  { id: 3, name: "T-Shirt", price: 25 },
  { id: 4, name: "Sweat Pants", price: 30 },
  { id: 5, name: "Nike Slides", price: 60 },
  { id: 6, name: "Curry Jersey", price: 120 },
  { id: 7, name: "Wilson Basketball", price: 240 },
  { id: 8, name: "Kobe Basketball shoes", price: 620 }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();


// Add to cart button
document.querySelectorAll(".add-to-cart").forEach((button, home) => {
 button.addEventListener("click", () => {
   const product = products[home];
                                                                                                                                                                                                                                                                                                                                
   // check if already in cart
   let existing = cart.find(item => item.id === product.id);
   if (existing) {
     existing.quantity += 1;
   } else {
     cart.push({ ...product, quantity: 1 });
   }


   localStorage.setItem("cart", JSON.stringify(cart));
   updateCartCount();
   alert(`${product.name} added to cart!`);
 });
});


function updateCartCount() {
 document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}
