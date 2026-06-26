const catalog = [
  {
    category: "Laptop",
    supplier: "PT ASUS Indonesia",
    items: [
      { name: "ASUS Vivobook 14", minPrice: 7000000, maxPrice: 10000000 },
      { name: "ASUS Zenbook 14", minPrice: 12000000, maxPrice: 18000000 },
      { name: "ASUS TUF Gaming A15", minPrice: 14000000, maxPrice: 22000000 },
      { name: "ASUS ROG Zephyrus G14", minPrice: 22000000, maxPrice: 32000000 }
    ]
  },

  {
    category: "Laptop",
    supplier: "PT Lenovo Indonesia",
    items: [
      { name: "Lenovo IdeaPad Slim 3", minPrice: 6500000, maxPrice: 9000000 },
      { name: "Lenovo ThinkPad E14", minPrice: 11000000, maxPrice: 18000000 },
      { name: "Lenovo LOQ 15", minPrice: 13000000, maxPrice: 20000000 }
    ]
  },

  {
    category: "Smartphone",
    supplier: "PT Samsung Electronics",
    items: [
      { name: "Samsung Galaxy S25", minPrice: 12000000, maxPrice: 18000000 },
      { name: "Samsung Galaxy A56", minPrice: 4500000, maxPrice: 6500000 },
      { name: "Samsung Galaxy Z Flip", minPrice: 15000000, maxPrice: 23000000 }
    ]
  },

  {
    category: "Accessories",
    supplier: "PT Logitech Indonesia",
    items: [
      { name: "Logitech G102", minPrice: 250000, maxPrice: 400000 },
      { name: "Logitech G502", minPrice: 700000, maxPrice: 1200000 },
      { name: "Logitech MX Master 3S", minPrice: 1200000, maxPrice: 1800000 }
    ]
  },

  {
    category: "Beauty",
    supplier: "PT Wardah Cosmetics",
    items: [
      { name: "Wardah UV Shield", minPrice: 45000, maxPrice: 80000 },
      { name: "Wardah Crystal Secret", minPrice: 85000, maxPrice: 150000 },
      { name: "Wardah Perfect Bright", minPrice: 40000, maxPrice: 90000 }
    ]
  }
];

module.exports = catalog;