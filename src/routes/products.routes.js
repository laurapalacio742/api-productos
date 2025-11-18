import express from "express";
const router = express.Router();

let products = [
  { id: 1, name: "Laptop", price: 3500, category: "electronics" },
  { id: 2, name: "Keyboard", price: 150, category: "electronics" },
  { id: 3, name: "Shirt", price: 80, category: "clothing" },
  { id: 4, name: "Book", price: 40, category: "books" }
];


router.get("/", (req, res) => {
  let { category, minPrice, maxPrice } = req.query;

  let filteredProducts = [...products];

  if (category) {
    filteredProducts = filteredProducts.filter(
      (p) => p.category === category
    );
  }

  if (minPrice) {
    if (isNaN(minPrice)) {
      return res.status(400).json({ error: "minPrice must be a number" });
    }
    filteredProducts = filteredProducts.filter(
      (p) => p.price >= Number(minPrice)
    );
  }

  if (maxPrice) {
    if (isNaN(maxPrice)) {
      return res.status(400).json({ error: "maxPrice must be a number" });
    }
    filteredProducts = filteredProducts.filter(
      (p) => p.price <= Number(maxPrice)
    );
  }

  res.json(filteredProducts);
});


router.get("/:id", (req, res) => {
  const { id } = req.params;
  
  const numericId = Number(id);
  if (isNaN(numericId)) {
    return res.status(400).json({ error: "ID must be a number" });
  }

  const product = products.find((p) => p.id === numericId);

  if (!product) {
    return res.status(404).json({ error: `Product with id ${id} not found` });
  }

  res.json(product);
});


router.post("/", (req, res) => {
  const { name, price, category } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({ error: "name, price and category are required" });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price,
    category
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});


router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, price, category } = req.body;

  const numericId = Number(id);
  if (isNaN(numericId)) {
    return res.status(400).json({ error: "ID must be a number" });
  }

  const productIndex = products.findIndex((p) => p.id === numericId);

  if (productIndex === -1) {
    return res.status(404).json({ error: `Product with id ${id} not found` });
  }

  if (name !== undefined) products[productIndex].name = name;
  if (price !== undefined) products[productIndex].price = price;
  if (category !== undefined) products[productIndex].category = category;

  res.json(products[productIndex]);
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const numericId = Number(id);
  if (isNaN(numericId)) {
    return res.status(400).json({ error: "ID must be a number" });
  }

  const productIndex = products.findIndex((p) => p.id === numericId);

  if (productIndex === -1) {
    return res.status(404).json({ error: `Product with id ${id} not found` });
  }

  products.splice(productIndex, 1);

  res.json({ message: `Product with id ${id} deleted successfully` });
});

export default router;
