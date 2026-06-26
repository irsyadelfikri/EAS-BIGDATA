const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    product_id: {
      type: String,
      required: true,
      unique: true,
    },

    product_name: {
      type: String,
      required: true,
    },

    category_id: {
      type: String,
      required: true,
    },

    category_name: {
      type: String,
      required: true,
    },

    supplier_id: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    stock: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Index
ProductSchema.index({ product_name: 1 });
ProductSchema.index({ category_name: 1 });
ProductSchema.index({ supplier_id: 1 });

module.exports = mongoose.model("Product", ProductSchema);