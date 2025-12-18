const fs = require("fs");

const categories = [
  "Clothing",
  "Electronics",
  "Grocery",
  "Home Appliances",
  "Organic Food",
];
const brands = [
  "Aarong",
  "Walton",
  "Samsung",
  "Pran",
  "Xiaomi",
  "Yellow",
  "RFL",
];

function generateData(count: number) {
  const products = [];
  for (let i = 1; i <= count; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const brand = brands[Math.floor(Math.random() * brands.length)];

    let name, description;

    if (category === "Clothing") {
      name = `${brand} Men's Slim Fit Panjabi`;
      description =
        "High-quality cotton fabric, perfect for Eid or traditional festivals in Bangladesh.";
    } else if (category === "Electronics") {
      name = `${brand} Android Smartphone`;
      description =
        "Latest features with powerful battery life and high-resolution camera.";
    } else if (category === "Grocery") {
      name = `${brand} Premium Miniket Rice`;
      description =
        "Polished and sorted premium quality rice from the green fields of Bangladesh.";
    } else {
      name = `${brand} Product Item ${i}`;
      description =
        "Reliable and affordable product designed for daily household use.";
    }

    products.push({
      name: name,
      description: description,
      category: category,
      price: Math.floor(Math.random() * (50000 - 100) + 100), // Price range: 100 to 50,000 BDT
    });
  }
  return products;
}

const data = generateData(1000);
fs.writeFileSync("./src/data/products.json", JSON.stringify(data, null, 2));
console.log("Successfully generated products.json with 1000 items!");
