const jsonServer = require('json-server');
const path = require('path');

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

// Set default middlewares (logger, static, cors and no-cache)
server.use(middlewares);

// Add custom routes before JSON Server router
server.use(jsonServer.rewriter(require('./routes.json')));

// Custom middleware for cart operations
server.use('/api/cart', (req, res, next) => {
  if (req.method === 'POST') {
    // Add timestamp when adding to cart
    req.body.addedAt = new Date().toISOString();
    
    // Generate ID if not provided
    if (!req.body.id) {
      const db = router.db;
      const cart = db.get('cart').value();
      req.body.id = cart.length > 0 ? Math.max(...cart.map(item => item.id)) + 1 : 1;
    }
  }
  next();
});

// Custom middleware for products
server.use('/api/products', (req, res, next) => {
  if (req.method === 'GET' && req.query.category) {
    // Filter products by category
    const db = router.db;
    const products = db.get('products')
      .filter(product => product.category.toLowerCase() === req.query.category.toLowerCase())
      .value();
    
    return res.json(products);
  }
  next();
});

// Add custom response headers
server.use((req, res, next) => {
  res.header('X-API-Version', '1.0.0');
  res.header('X-Powered-By', 'Mock API Server');
  next();
});

// Use default router
server.use('/api', router);

// Custom 404 handler
server.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.url} not found`,
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`Mock API Server is running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('  GET    /api/products - Get all products');
  console.log('  GET    /api/products/:id - Get product by ID');
  console.log('  GET    /api/products?category=Phones - Get products by category');
  console.log('  POST   /api/cart - Add item to cart');
  console.log('  GET    /api/cart - Get cart items');
  console.log('  DELETE /api/cart/:id - Remove item from cart');
  console.log('  GET    /api/categories - Get all categories');
});
