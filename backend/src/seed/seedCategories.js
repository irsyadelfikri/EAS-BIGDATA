const Category = require("../models/Category");
const { categories } = require("./constants");

const seedCategories = async () => {

    console.log("Creating Categories...");

    await Category.deleteMany();

    const data = categories.map((name, index) => ({
        category_id: `CAT-${String(index + 1).padStart(3, "0")}`,
        category_name: name
    }));

    await Category.insertMany(data);

    console.log(`✅ ${data.length} Categories Created`);
};

module.exports = seedCategories;