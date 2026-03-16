const products=[
{id:1,name:"Shoes",price:2000,img:"images/shoe1.webp"},
{id:2,name:"Smart Watch",price:1500,img:"images/watch1.webp"},
{id:3,name:"Headphones",price:1800,img:"images/headphones1.webp"},
{id:4,name:"Bag",price:1200,img:"images/bag1.webp"},
{id:5,name:"Water Bottle",price:500,img:"images/bottle.webp"},
{id:6,name:"Flower vase",price:1200,img:"images/flowervase.webp"},
{id:7,name:"Wind Chime",price:1200,img:"images/windchime.webp"}
];

function loadProducts(){
let box=document.getElementById("productBox");
box.innerHTML="";
products.forEach(p=>{
box.innerHTML+=`
<div class="card">
<img src="${p.img}" onclick="openDetails(${p.id})">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
</div>`;
});
}

function openDetails(id){
localStorage.setItem("pid",id);
location.href="details.html";
}

function loadDetails(){
let id=localStorage.getItem("pid");
let p=products.find(x=>x.id==id);

document.getElementById("detailBox").innerHTML=`
<div class="card">
<img src="${p.img}" 
onmouseover="showPreview(this.src)" 
onmouseout="hidePreview()">
<h2>${p.name}</h2>
<h3>₹${p.price}</h3>
</div>`;
}

function showPreview(src){
document.getElementById("previewImg").src=src;
document.getElementById("preview").classList.add("show");
}

function hidePreview(){
document.getElementById("preview").classList.remove("show");
}

function addCart(){
let id=localStorage.getItem("pid");
let p=products.find(x=>x.id==id);
let qty=document.getElementById("qty").value;

let cart=JSON.parse(localStorage.getItem("cart"))||[];
cart.push({name:p.name,price:p.price,qty:Number(qty)});
localStorage.setItem("cart",JSON.stringify(cart));

alert("Added to Cart");
}

function buyNow(){
location.href="thanks.html";
}

function showCart(){
let data=JSON.parse(localStorage.getItem("cart"))||[];
let box=document.getElementById("cartItems");
let total=0;

data.forEach((item,i)=>{
total+=item.price*item.qty;
box.innerHTML+=`
<div class="card">
<h3>${item.name}</h3>
<p>Qty ${item.qty}</p>
<p>Total ₹${item.price*item.qty}</p>
<button onclick="removeItem(${i})">Remove</button>
</div>`;
});

document.getElementById("total").innerText="Grand Total ₹"+total;
}

function removeItem(i){
let cart=JSON.parse(localStorage.getItem("cart"));
cart.splice(i,1);
localStorage.setItem("cart",JSON.stringify(cart));
location.reload();
}

function searchProduct(){
let val=document.getElementById("search").value.toLowerCase();
let cards=document.querySelectorAll(".card");

cards.forEach(c=>{
c.style.display=c.innerText.toLowerCase().includes(val)
?"block":"none";
});
}