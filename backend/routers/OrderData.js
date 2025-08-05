// const express = require('express');
// const router = express.Router();
// const Order = require("../models/Orders");

// router.post('/OrderData', async (req, res) => {
//   let data = req.body.order_data;

//   // Add order date at the beginning of the order data
//   data.splice(0, 0, { Order_date: req.body.order_date });

//   try {
//     let existingOrder = await Order.findOne({ email: req.body.email });

//     if (!existingOrder) {
//       // If no existing order, create a new one
//       await Order.create({
//         email: req.body.email,
//         order_data: [data]
//       });

//       return res.json({ success: true });
//     } else {
//       // If order already exists, push new order into order_data array
//       await Order.findOneAndUpdate(
//         { email: req.body.email },
//         { $push: { order_data: data } }
//       );

//       return res.json({ success: true });
//     }

//   } catch (error) {
//     console.error(error.message);
//     return res.status(500).send("Server Error: " + error.message);
//   }
// });

// module.exports = router;
