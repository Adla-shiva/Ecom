// controllers/paymentController.js

const Stripe = require("stripe");
const Order = require("../models/Order");

const stripe = Stripe(process.env.STRIPE_SECRET);

exports.createPayment = async (req,res) => {

  const {amount, productId, userId} = req.body;

  try{

    // create order first
    const order = await Order.create({
      userId,
      productId,
      amount,
      status:"pending"
    });

    // create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, // stripe uses paise
      currency: "inr",
      metadata:{
        orderId: order._id.toString()
      }
    });

    // store paymentIntentId
    order.paymentIntentId = paymentIntent.id;
    await order.save();

    res.json({
      clientSecret: paymentIntent.client_secret,
      orderId: order._id
    });

  }catch(err){
    res.status(500).json(err);
  }

};

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

exports.webhookHandler = async (req,res) => {

  const sig = req.headers["stripe-signature"];

  let event;

  try{

    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      endpointSecret
    );

  }catch(err){

    console.log("Webhook signature error");

    return res.status(400).send(`Webhook Error: ${err.message}`);

  }

  // handle payment success
  if(event.type === "payment_intent.succeeded"){

    const paymentIntent = event.data.object;

    const orderId = paymentIntent.metadata.orderId;

    await Order.findByIdAndUpdate(orderId,{
      status:"paid"
    });

    console.log("Payment successful for order:",orderId);

  }

  if(event.type === "payment_intent.payment_failed"){

    const paymentIntent = event.data.object;

    const orderId = paymentIntent.metadata.orderId;

    await Order.findByIdAndUpdate(orderId,{
      status:"failed"
    });

  }

  res.json({received:true});
};