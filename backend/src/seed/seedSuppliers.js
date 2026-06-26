const Supplier = require("../models/Supplier");
const suppliers = require("./data/suppliers");

const seedSuppliers = async () => {

    console.log("Creating Suppliers...");

    await Supplier.deleteMany();

    const data = suppliers.map((supplier, index) => ({
        supplier_id: `SUP-${String(index + 1).padStart(6, "0")}`,
        ...supplier
    }));

    await Supplier.insertMany(data);

    console.log(`✅ ${data.length} Suppliers Created`);

};

module.exports = seedSuppliers;