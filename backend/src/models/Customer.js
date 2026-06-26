const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema(
  {
    customer_id: {
      type: String,
      required: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    phone: {
      type: String,
      required: true,
    },

    member_level: {
      type: String,
      enum: ["Regular", "Silver", "Gold"],
      default: "Regular",
    },

    address: {
      city: String,
      province: String,
    },
  },
  {
    timestamps: true,
  }
);

// Index
CustomerSchema.index({ "address.city": 1 });

module.exports = mongoose.model("Customer", CustomerSchema);