<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Products - LOVING HOMES</title>
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="products.css">
<script src="script.js"></script>
</head>

<body>

<header>
<div class="logo">LOVING HOMES</div>
<div class="menu-toggle" onclick="toggleMenu()">☰</div>
<nav id="navLinks">
<a href="index.html">Home</a>
<a href="about.html">About</a>
<a href="services.html">Services</a>
<a href="products.html">Products</a>
<a href="packages.html">Packages</a>
<a href="contact.html">Contact</a>
</nav>
</header>

<section class="products">
<h1>Our Products</h1>

<button onclick="speakEnglish(document.querySelector('.products').innerText)">🔊 Play</button>
<button onclick="zoomIn()">🔍 Zoom In</button>
<button onclick="zoomOut()">🔎 Zoom Out</button>


<div class="product-grid">

<div class="product-card">
<img src="food.jpg" alt="Dog Food">
<h3>Dog Food</h3>
<p class="price">$20</p>
</div>

<div class="product-card">
<img src="toy.avif" alt="Dog Toy">
<h3>Dog Toy</h3>
<p class="price">$10</p>
</div>

<div class="product-card">
<img src="bed.jpg" alt="Dog Bed">
<h3>Dog Bed</h3>
<p class="price">$35</p>
</div>

<div class="product-card">
<img src="collar.jpg" alt="Dog Collar">
<h3>Dog Collar</h3>
<p class="price">$15</p>
</div>

<div class="product-card">
<img src="leash.jpg" alt="Dog Leash">
<h3>Dog Leash</h3>
<p class="price">$12</p>
</div>

<div class="product-card">
<img src="treats.jpg" alt="Dog Treats">
<h3>Dog Treats</h3>
<p class="price">$8</p>
</div>

<div class="product-card">
<img src="bowl.jpg" alt="Dog Bowl">
<h3>Dog Bowl</h3>
<p class="price">$18</p>
</div>

<div class="product-card">
<img src="chew.jpg" alt="Chew Toy">
<h3>Chew Toy</h3>
<p class="price">$11</p>
</div>

</div>
</section>

<footer>
© 2026 LOVING HOMES Hotels
<div>📞 +967 782451520</div>
<div>📍 Hong Kong, china</div>
</footer>

</body>
</html>