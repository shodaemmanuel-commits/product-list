// =====================
// Product Data
// =====================
const products = [
  {
    id: 1,
    name: "iPhone 15",
    category: "Phone",
    price: 950,
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    category: "Phone",
    price: 900,
  },
  {
    id: 3,
    name: "MacBook Air M3",
    category: "Laptop",
    price: 1500,
  },
  {
    id: 4,
    name: "HP Pavilion",
    category: "Laptop",
    price: 850,
  },
  {
    id: 5,
    name: "Sony WH-1000XM5",
    category: "Accessory",
    price: 350,
  },
  {
    id: 6,
    name: "Wireless Mouse",
    category: "Accessory",
    price: 45,
  },
  {
    id: 7,
    name: "Dell XPS 13",
    category: "Laptop",
    price: 1400,
  },
  {
    id: 8,
    name: "AirPods Pro",
    category: "Accessory",
    price: 250,
  },
];

// =====================
// DOM Elements
// =====================
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const productContainer = document.getElementById("products");

// =====================
// Display Products
// =====================
const displayProducts = (productList) => {
  productContainer.innerHTML = "";

  if (productList.length === 0) {
    productContainer.innerHTML = "<h2>No products found.</h2>";
    return;
  }

  productList.map(({ name, category, price }) => {
    productContainer.innerHTML += `
      <div class="card">
        <h2>${name}</h2>
        <p><strong>Category:</strong> ${category}</p>
        <h3>$${price}</h3>
      </div>
    `;
  });
};

// =====================
// Filter Products
// =====================
const filterProducts = () => {
  const searchValue = searchInput.value.toLowerCase();
  const selectedCategory = categorySelect.value;

  const filteredProducts = products.filter(({ name, category }) => {
    const matchesSearch = name
      .toLowerCase()
      .includes(searchValue);

    const matchesCategory =
      selectedCategory === "All" ||
      category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  displayProducts(filteredProducts);
};

// =====================
// Event Listeners
// =====================
searchInput.addEventListener("input", filterProducts);

categorySelect.addEventListener("change", filterProducts);

// Initial Display

displayProducts(products);

// Spread Operator 
const newProduct = {
  id: 9,
  name: "Gaming Keyboard",
  category: "Accessory",
  price: 120,
};

const updatedProducts = [...products, newProduct];

console.log("Updated Products:");
console.log(updatedProducts);


// Rest + Reduce 
const calculateTotal = (...prices) => {
  return prices.reduce((total, price) => total + price, 0);
};

const total = calculateTotal(100, 250, 75, 300);

console.log("Total Price:", total);

// Reduce Example

const totalInventoryValue = products.reduce(
  (sum, product) => sum + product.price,
  0
);

console.log("Inventory Value:", totalInventoryValue);


// Map 
const productNames = products.map(({ name }) => name);

console.log("Product Names:");
console.log(productNames);

// Destructuring
const firstProduct = products[0];

const { name, category, price } = firstProduct;

console.log(name);
console.log(category);
console.log(price);