const Order = require("../models/Order");
const Customer = require("../models/Customer");
const Product = require("../models/Product");

const getDashboard = async (req, res) => {
  try {

    const totalOrders = await Order.countDocuments();

    const totalCustomers = await Customer.countDocuments();

    const totalProducts = await Product.countDocuments();

    const revenue = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: "$total_amount"
          }
        }
      }
    ]);

    res.json({
      success: true,

      data: {

        totalOrders,

        totalCustomers,

        totalProducts,

        totalRevenue:
          revenue.length > 0
            ? revenue[0].totalRevenue
            : 0

      }

    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const getTopProducts = async (req, res) => {

    try {

        const result = await Order.aggregate([

            {
                $unwind: "$items"
            },

            {
                $group: {

                    _id: "$items.product_name",

                    totalSold: {
                        $sum: "$items.quantity"
                    },

                    revenue: {
                        $sum: "$items.subtotal"
                    }

                }

            },

            {
                $sort: {
                    totalSold: -1
                }
            },

            {
                $limit: 10
            }

        ]);

        res.json({

            success: true,

            data: result

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

const getMonthlySales = async (req, res) => {

    try {

        const result = await Order.aggregate([

            {
                $group: {

                    _id: {
                        month: {
                            $month: "$order_date"
                        }
                    },

                    revenue: {
                        $sum: "$total_amount"
                    },

                    totalOrders: {
                        $sum: 1
                    }

                }

            },

            {
                $sort: {
                    "_id.month": 1
                }
            }

        ]);

        res.json({

            success: true,

            data: result

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

const getTopCategories = async (req, res) => {

    try {

        const result = await Order.aggregate([

            {
                $unwind: "$items"
            },

            {
                $group: {

                    _id: "$items.category_name",

                    totalSold: {
                        $sum: "$items.quantity"
                    },

                    revenue: {
                        $sum: "$items.subtotal"
                    }

                }

            },

            {
                $sort: {
                    revenue: -1
                }
            }

        ]);

        res.json({

            success: true,

            data: result

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

const getTopCities = async (req, res) => {
  try {

    const result = await Order.aggregate([
      {
        $group: {
          _id: "$customer.city",

          totalOrders: {
            $sum: 1
          },

          revenue: {
            $sum: "$total_amount"
          }
        }
      },
      {
        $sort: {
          revenue: -1
        }
      }
    ]);

    res.json({
      success: true,
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const getPaymentMethods = async (req, res) => {

  try {

    const result = await Order.aggregate([
      {
        $group: {
          _id: "$payment_method",

          totalOrders: {
            $sum: 1
          },

          revenue: {
            $sum: "$total_amount"
          }
        }
      },
      {
        $sort: {
          totalOrders: -1
        }
      }
    ]);

    res.json({
      success: true,
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

const getMemberLevels = async (req, res) => {

  try {

    const result = await Order.aggregate([
      {
        $group: {
          _id: "$customer.member_level",

          totalOrders: {
            $sum: 1
          },

          revenue: {
            $sum: "$total_amount"
          }
        }
      },
      {
        $sort: {
          revenue: -1
        }
      }
    ]);

    res.json({
      success: true,
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};



module.exports = {
  getDashboard,
  getTopProducts,
  getMonthlySales,
  getTopCategories,
  getTopCities,
  getPaymentMethods,
  getMemberLevels
};