const mongoose = require('mongoose');

// 1️⃣ Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/ecommerceDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// 2️⃣ Define Variant Schema
const variantSchema = new mongoose.Schema({
    color: String,
    size: String,
    stock: Number
});

// 3️⃣ Define Product Schema
const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    category: String,
    variants: [variantSchema]  // Nested array of variants
});

// 4️⃣ Create Product Model
const Product = mongoose.model('Product', productSchema);

// 5️⃣ Insert Sample Products
async function insertProducts() {
    await Product.deleteMany(); // Clear existing data

    const products = [
        {
            name: "T-shirt",
            price: 499,
            category: "Clothing",
            variants: [
                { color: "Red", size: "M", stock: 10 },
                { color: "Blue", size: "L", stock: 5 }
            ]
        },
        {
            name: "Sneakers",
            price: 2999,
            category: "Footwear",
            variants: [
                { color: "Black", size: 9, stock: 7 },
                { color: "White", size: 10, stock: 3 }
            ]
        },
        {
            name: "Jeans",
            price: 1299,
            category: "Clothing",
            variants: [
                { color: "Blue", size: "32", stock: 15 },
                { color: "Black", size: "34", stock: 8 }
            ]
        }
    ];

    await Product.insertMany(products);
    console.log("✅ Sample products inserted!");
}

// 6️⃣ Queries
async function runQueries() {
    // a) Retrieve all products
    const allProducts = await Product.find();
    console.log("\nAll Products:");
    console.log(allProducts);

    // b) Filter products by category "Clothing"
    const clothingProducts = await Product.find({ category: "Clothing" });
    console.log("\nClothing Products:");
    console.log(clothingProducts);

    // c) Project only variant details (color and stock)
    const variantDetails = await Product.find({}, { name: 1, 'variants.color': 1, 'variants.stock': 1 });
    console.log("\nVariant Details (color & stock):");
    console.log(variantDetails);

    // d) Filter products that have a variant with color "Red"
    const redProducts = await Product.find({ 'variants.color': 'Red' });
    console.log("\nProducts with Red Variant:");
    console.log(redProducts);
}

// 7️⃣ Run the app
async function main() {
    await insertProducts();
    await runQueries();
    mongoose.connection.close();
}

main();
