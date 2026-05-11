const products = [
  {
    id: 1,
    name: 'Laptop Dell XPS 15',
    price: 1499.99,
    category: 'Electronics',
    stock: 12
  },
  {
    id: 2,
    name: 'Book JavaScript Basics',
    price: 29.99,
    category: 'Books',
    stock: 20
  }
];

// GET /api/products
const getProducts = (req, res) => {
  res.status(200).json(products);
};

// GET /api/products/:id
const getProduct = (req, res) => {
  const product = products.find(
    (p) => p.id === parseInt(req.params.id)
  );

  if (!product) {
    res.status(404);
    throw new Error('Produkti nuk u gjet');
  }

  res.status(200).json(product);
};

// POST /api/products
const createProduct = (req, res) => {
  const { name, price, category, stock } = req.body;

  if (!name) {
    res.status(400);
    throw new Error('Ju lutem shkruani emrin');
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price,
    category,
    stock
  };

  products.push(newProduct);

  res.status(201).json({
    message: 'Produkt i krijuar',
    data: newProduct
  });
};

// PUT /api/products/:id
const updateProduct = (req, res) => {
  const product = products.find(
    (p) => p.id === parseInt(req.params.id)
  );

  if (!product) {
    res.status(404);
    throw new Error('Produkti nuk u gjet');
  }

  product.name = req.body.name || product.name;
  product.price = req.body.price || product.price;
  product.category = req.body.category || product.category;
  product.stock = req.body.stock || product.stock;

  res.status(200).json({
    message: `Produkti ${req.params.id} u përditësua`,
    data: product
  });
};

// DELETE /api/products/:id
const deleteProduct = (req, res) => {
  const product = products.find(
    (p) => p.id === parseInt(req.params.id)
  );

  if (!product) {
    res.status(404);
    throw new Error('Produkti nuk u gjet');
  }

  res.status(200).json({
    message: `Produkti ${req.params.id} u fshi`
  });
};

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
};
