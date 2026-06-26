const express = require("express");

const router = express.Router();

const {
  getDashboard,
  getTopProducts,
  getMonthlySales,
  getTopCategories,
  getTopCities,
  getPaymentMethods,
  getMemberLevels
} = require("../controllers/analyticsController");

router.get("/dashboard", getDashboard);
router.get("/top-products", getTopProducts);
router.get("/monthly-sales", getMonthlySales);
router.get("/top-categories", getTopCategories);
router.get("/top-cities", getTopCities);
router.get("/payment-methods", getPaymentMethods);
router.get("/member-levels", getMemberLevels);

module.exports = router;