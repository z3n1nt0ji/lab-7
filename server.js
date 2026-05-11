const express = require('express');
const dotenv = require('dotenv').config();

const { errorHandler } = require('./middleware/errorMiddleware');

const port = process.env.PORT || 5000;

const app = express();

// Middleware për parsimin e JSON
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use('/api/products', require('./routes/productRoutes'));

// Middleware për gabimet
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server në porten ${port}`);
});
