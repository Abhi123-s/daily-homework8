// Main express app
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();

const productsRouter = require('./routes/products');

const app = express();

// connect to MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/productdb';
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// view engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// middlewares
app.use(express.urlencoded({ extended: true })); // parse form data
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// routes
app.use('/products', productsRouter);

// redirect root to /products
app.get('/', (req, res) => res.redirect('/products'));

module.exports = app;
