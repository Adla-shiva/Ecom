const Product = require("./models/Product");

async function createProduct() {

  const product = new Product({
    name: "Hoodie",
    price: 1200,
    category: "clothing",
    size: "M",
    stock: 20
  });

  await product.save();

  console.log("Product saved");
}

async function getProducts() {

  const products = await Product.find();

  console.log(products);

}

await Product.updateOne(
  { name: "Hoodie" },
  { price: 1500 }
);


await Product.deleteOne({ name: "Hoodie" });