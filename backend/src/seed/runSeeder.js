require("dotenv").config();

const mongoose = require("mongoose");

const connectDB = require("../config/db");

const seedCategories = require("./seedCategories");

const seedSuppliers = require("./seedSuppliers");

const seedProducts = require("./seedProducts");

const seedCustomers = require("./seedCustomers");

const seedOrders = require("./seedOrders");

const runSeeder = async () => {

    try {

        await connectDB();

        console.log("🚀 Seeder Started");

        await seedCategories();
        
        await seedSuppliers();
        
        await seedProducts();

        await seedCustomers();

        await seedOrders();

        console.log("🎉 Seeder Finished");

        process.exit();

    } catch (error) {

        console.log(error);

        process.exit(1);

    }

};

runSeeder();