const User = require("../models/User");
const Product = require("../models/Product");

exports.dashboardStats = async(req,res)=>{

    const users = await User.countDocuments();
    const products = await Product.countDocuments();

    res.json({
        totalUsers:users,
        totalProducts:products
    });
};