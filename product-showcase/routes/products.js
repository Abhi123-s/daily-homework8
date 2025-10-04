// Routes for /products
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const nodemailer = require('nodemailer');
require('dotenv').config();

// GET /products - list all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({});
    const msg = req.query.msg || null;
    res.render('products', { products, msg });
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).send('Error fetching products');
  }
});

// POST /products/email - send product info via email (to Mailtrap)
router.post('/email', async (req, res) => {
  const productId = req.body.productId;
  if (!productId) {
    return res.redirect('/products?msg=' + encodeURIComponent('No product selected'));
  }

  try {
    const product = await Product.findById(productId);
    if (!product) {
      return res.redirect('/products?msg=' + encodeURIComponent('Product not found'));
    }

    // create nodemailer transporter (Mailtrap)
    const transporter = nodemailer.createTransport({
      host: process.env.MAILTRAP_HOST || 'smtp.mailtrap.io',
      port: parseInt(process.env.MAILTRAP_PORT || '2525', 10),
      auth: {
        user: process.env.MAILTRAP_USER || 'your_mailtrap_user',
        pass: process.env.MAILTRAP_PASS || 'your_mailtrap_pass'
      }
    });

    const mailOptions = {
      from: '"Product Showcase" <no-reply@example.com>',
      to: process.env.TARGET_EMAIL || 'recipient@example.com',
      subject: `Product info: ${product.name}`,
      text:
        `Product name: ${product.name}\n` +
        `Description: ${product.description}\n` +
        `Price: ${product.price}\n`
    };

    await transporter.sendMail(mailOptions);

    res.redirect('/products?msg=' + encodeURIComponent('Email sent successfully'));
  } catch (err) {
    console.error('Error sending email:', err);
    res.redirect('/products?msg=' + encodeURIComponent('Error sending email'));
  }
});

module.exports = router;
