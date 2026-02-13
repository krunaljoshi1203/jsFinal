let products = JSON.parse(localStorage.getItem("products")) || []
let editIndex = -1

function saveToLocal(){
localStorage.setItem("products",JSON.stringify(products))
}

function displayProducts(data){
let list = document.getElementById("productList")
list.innerHTML = ""
data.forEach((product,index)=>{
list.innerHTML += `
<div class="card">
<img src="${product.image || 'https://via.placeholder.com/300'}">
<h3>${product.title}</h3>
<p>₹ ${product.price}</p>
<p>${product.category}</p>
<div class="actions">
<button onclick="editProduct(${index})">Edit</button>
<button onclick="deleteProduct(${index})">Delete</button>
</div>
</div>
`
})
}

function addProduct(){
let title = document.getElementById("title").value.trim()
let price = document.getElementById("price").value.trim()
let image = document.getElementById("image").value.trim()
let category = document.getElementById("category").value.trim()

if(title==="" || price===""){
alert("Title and Price required")
return
}

let product = {title,price:Number(price),image,category}

if(editIndex === -1){
products.push(product)
}else{
products[editIndex] = product
editIndex = -1
document.getElementById("submitBtn").innerText="Add Product"
}

saveToLocal()
displayProducts(products)
clearInputs()
}

function editProduct(index){
let product = products[index]
document.getElementById("title").value = product.title
document.getElementById("price").value = product.price
document.getElementById("image").value = product.image
document.getElementById("category").value = product.category
editIndex = index
document.getElementById("submitBtn").innerText="Update Product"
}

function deleteProduct(index){
products.splice(index,1)
saveToLocal()
displayProducts(products)
}

function searchProduct(){
let value = document.getElementById("search").value.toLowerCase()
let filtered = products.filter(p=>p.title.toLowerCase().includes(value))
displayProducts(filtered)
}

function sortProducts(type){
if(type==="low"){
products.sort((a,b)=>a.price-b.price)
}
if(type==="high"){
products.sort((a,b)=>b.price-a.price)
}
displayProducts(products)
}

function filterCategory(cat){
if(cat===""){
displayProducts(products)
}else{
let filtered = products.filter(p=>p.category===cat)
displayProducts(filtered)
}
}

function clearInputs(){
document.getElementById("title").value=""
document.getElementById("price").value=""
document.getElementById("image").value=""
document.getElementById("category").value=""
}

displayProducts(products)
