const mongoose = require("mongoose");

// Schema untuk item dalam order (Embedded Document)
const ItemSchema = new mongoose.Schema(
  {
    product_id: {
      type: String,
      required: true,
    },

    product_name: {
      type: String,
      required: true,
    },

    category_name: {
      type: String,
      required: true,
    },

    supplier_id: String,

    supplier_name: String,

    price: {
      type: Number,
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
    },

    subtotal: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
);

// Schema customer dalam order (Embedded Document)
const CustomerSchema = new mongoose.Schema(
  {
    customer_id: String,
    name: String,
    city: String,
    province: String,
    member_level: String,
  },
  { _id: false }
);

// Schema utama Order
const OrderSchema = new mongoose.Schema(
  {
    order_id: {
      type: String,
      required: true,
      unique: true,
    },

    order_date: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Completed", "Cancelled"],
      default: "Pending",
    },

    customer: CustomerSchema,

    items: [ItemSchema],

    payment_method: {
      type: String,
      enum: ["Transfer", "COD", "E-Wallet"],
      required: true,
    },

    total_amount: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index untuk optimasi query
OrderSchema.index({ order_date: 1 });

OrderSchema.index({ status: 1 });

OrderSchema.index({ "customer.customer_id": 1 });

OrderSchema.index({ "customer.city": 1 });

OrderSchema.index({ "items.category_name": 1 });

module.exports = mongoose.model("Order", OrderSchema);