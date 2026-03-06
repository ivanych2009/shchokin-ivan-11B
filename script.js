// Отримання параметрів з URL
const params = new URLSearchParams(window.location.search);

if (document.getElementById("product-name")) {
	document.getElementById("product-name").innerText = params.get("name");
	document.getElementById("product-price").innerText = params.get("price") + " грн";
	document.getElementById("product-img").src = "images/" + params.get("img");
}

function addToCart() {
	let cart = JSON.parse(localStorage.getItem("cart")) || [];

	let item = {
		name: params.get("name"),
		price: parseInt(params.get("price"))
	};

	cart.push(item);
	localStorage.setItem("cart", JSON.stringify(cart));

	alert("Додано в кошик!");
}

// Відображення кошика
if (document.getElementById("cart-items")) {
	let cart = JSON.parse(localStorage.getItem("cart")) || [];
	let total = 0;

	cart.forEach(item => {
		let li = document.createElement("li");
		li.innerText = item.name + " - " + item.price + " грн";
		document.getElementById("cart-items").appendChild(li);
		total += item.price;
	});

	document.getElementById("total").innerText = total;
}

function confirmOrder() {
	alert("Замовлення оформлено!");
	localStorage.removeItem("cart");
	window.location.href = "index.html";
}