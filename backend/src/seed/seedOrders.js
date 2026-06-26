const Order = require("../models/Order");
const Customer = require("../models/Customer");
const Product = require("../models/Product");
const Supplier = require("../models/Supplier");

const { paymentMethods } = require("./constants");

const TOTAL_ORDERS = 10000;

const randomItem = (array) =>
  array[Math.floor(Math.random() * array.length)];

const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

// Status dengan distribusi realistis
const randomStatus = () => {
  const rand = Math.random();

  if (rand < 0.80) return "Completed";
  if (rand < 0.95) return "Pending";
  return "Cancelled";
};

// Payment dengan distribusi realistis
const randomPayment = () => {
  const rand = Math.random();

  if (rand < 0.45) return "Transfer";
  if (rand < 0.85) return "E-Wallet";
  return "COD";
};

// Tanggal acak selama tahun 2025
const randomDate = () => {
  const start = new Date("2025-01-01");
  const end = new Date("2025-12-31");

  return new Date(
    start.getTime() +
      Math.random() * (end.getTime() - start.getTime())
  );
};

const seedOrders = async () => {

  console.log("Creating Orders...");

  await Order.deleteMany();

  const customers = await Customer.find();
  const products = await Product.find();
  const suppliers = await Supplier.find();

  const orders = [];

  for (let i = 1; i <= TOTAL_ORDERS; i++) {

    const customer = randomItem(customers);

    const totalItems = randomInt(1, 5);

    const items = [];

    let totalAmount = 0;

    for (let j = 0; j < totalItems; j++) {

      const product = randomItem(products);

      const supplier = suppliers.find(
        s => s.supplier_id === product.supplier_id
      );

      const quantity = randomInt(1, 3);

      const subtotal = quantity * product.price;

      totalAmount += subtotal;

      items.push({

        product_id: product.product_id,

        product_name: product.product_name,

        category_name: product.category_name,

        supplier_id: product.supplier_id,

        supplier_name: supplier
          ? supplier.supplier_name
          : "Unknown Supplier",

        price: product.price,

        quantity,

        subtotal

      });

    }

    orders.push({

      order_id: `ORD-${String(i).padStart(8, "0")}`,

      order_date: randomDate(),

      status: randomStatus(),

      customer: {

        customer_id: customer.customer_id,

        name: customer.name,

        city: customer.address.city,

        province: customer.address.province,

        member_level: customer.member_level

      },

      items,

      payment_method: randomPayment(),

      total_amount: totalAmount

    });

  }

  await Order.insertMany(orders);

  console.log(`✅ ${orders.length} Orders Created`);

};

module.exports = seedOrders;