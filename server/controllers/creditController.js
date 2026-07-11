import Transaction from "../models/Transaction.js";
import Stripe from 'stripe';
import User from "../models/User.js";

const plans = [
  {
    _id: "basic",
    name: "Basic",
    price: 10,
    credits: 100,
    features: ['100 text generations', '50 image generations', 'Standard support']
  },
  {
    _id: "pro",
    name: "Pro",
    price: 20,
    credits: 500,
    features: ['500 text generations', '200 image generations', 'Priority support', 'Faster response time']
  },
  {
    _id: "premium",
    name: "Premium",
    price: 30,
    credits: 1000,
    features: ['1000 text generations', '500 image generations', '24/7 VIP support', 'Dedicated account manager']
  }
];

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const getPlans = async (req, res) => {
  try {
    res.json({ success: true, plans });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const purchasePlans = async (req, res) => {
  try {
    const { planId } = req.body;
    const plan = plans.find(p => p._id === planId);

    if (!plan) {
      return res.json({ success: false, message: "Invalid plan" });
    }

    const transaction = await Transaction.create({
      userId: req.user._id,
      planId: plan._id,
      amount: plan.price,
      credits: plan.credits,
      isPaid: false
    });

    const { origin } = req.headers;

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: plan.price * 100,
            product_data: {
              name: plan.name
            }
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/loading`,
      cancel_url: `${origin}`,
      metadata: {
        transactionId: transaction._id.toString(),
        appId: 'quickgpt'
      },
      expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
    });

    res.json({ success: true, url: session.url });
  } catch (error) {
    console.error("Purchase plan error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const addCreditsDirect = async (req, res) => {
  try {
    const { credits } = req.body;
    
    if (!credits || credits <= 0) {
      return res.json({ success: false, message: "Invalid credit amount" });
    }
    
    const user = await User.findById(req.user._id);
    user.credits = (user.credits || 0) + credits;
    await user.save();
    
    res.json({ 
      success: true, 
      credits: user.credits,
      message: `Successfully added ${credits} credits`
    });
  } catch (error) {
    console.error("❌ Add credits direct error:", error);
    res.json({ success: false, message: error.message });
  }
};