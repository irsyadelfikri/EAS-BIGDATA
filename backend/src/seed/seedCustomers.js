const { faker } = require("@faker-js/faker");
const Customer = require("../models/Customer");
const {
  cities,
  provinces,
  memberLevels,
} = require("./constants");

const TOTAL_CUSTOMERS = 20000;

const randomItem = (array) =>
  array[Math.floor(Math.random() * array.length)];

const seedCustomers = async () => {
  console.log("Creating Customers...");

  await Customer.deleteMany();

  const customers = [];

  for (let i = 1; i <= TOTAL_CUSTOMERS; i++) {
    customers.push({
      customer_id: `CUS-${String(i).padStart(6, "0")}`,

      name: faker.person.fullName(),

      email: `customer${i}@bigcart.com`,

      phone: faker.phone.number("08##########"),

      member_level: randomItem(memberLevels),

      address: {
        city: randomItem(cities),
        province: randomItem(provinces),
      },
    });
  }

  await Customer.insertMany(customers);

  console.log(`✅ ${customers.length} Customers Created`);
};

module.exports = seedCustomers;