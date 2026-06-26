const mongoose = require("mongoose");

const SupplierSchema = new mongoose.Schema(
  {
    supplier_id: {
      type: String,
      required: true,
      unique: true,
    },

    supplier_name: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    country: {
      type: String,
      default: "Indonesia",
    },
  },
  {
    timestamps: true,
  }
);

SupplierSchema.index({ supplier_name: 1 });

module.exports = mongoose.model("Supplier", SupplierSchema);