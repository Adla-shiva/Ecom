const Product = require("../models/Product");

exports.createProduct = async(req,res)=>{
    const product = await Product.create(req.body);
    res.json(product);
};

exports.getProducts = async(req,res)=>{

    const keyword = req.query.search
    ? {name: {$regex:req.query.search,$options:"i"}}
    : {};

    const products = await Product.find(keyword);

    res.json(products);
};

exports.updateProduct = async(req,res)=>{
    const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );

    res.json(product);
};

exports.deleteProduct = async(req,res)=>{
    await Product.findByIdAndDelete(req.params.id);
    res.json({message:"Product deleted"});
};