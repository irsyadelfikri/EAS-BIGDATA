const Product = require("../models/Product");
const Category = require("../models/Category");
const Supplier = require("../models/Supplier");
const catalog = require("./data/catalog");

const randomPrice = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const randomStock = () =>
  Math.floor(Math.random() * 200) + 10;

const seedProducts = async () => {
  console.log("Creating Products...");

  await Product.deleteMany();

  const categories = await Category.find();
  const suppliers = await Supplier.find();

  const products = [];

  let counter = 1;

  for (const item of catalog) {
    const category = categories.find(
      (c) => c.category_name === item.category
    );

    const supplier = suppliers.find(
      (s) => s.supplier_name === item.supplier
    );

    if (!category || !supplier) continue;

    for (const product of item.items) {
      products.push({
        product_id: `PRO-${String(counter).padStart(6, "0")}`,
        product_name: product.name,
        category_id: category.category_id,
        category_name: category.category_name,
        supplier_id: supplier.supplier_id,
        price: randomPrice(product.minPrice, product.maxPrice),
        stock: randomStock(),
      });

      counter++;
    }
  }

  await Product.insertMany(products);

  console.log(`✅ ${products.length} Products Created`);
};

module.exports = seedProducts;