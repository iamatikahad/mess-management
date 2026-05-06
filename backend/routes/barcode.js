const router = require('express').Router();
const auth = require('../middleware/auth');
const axios = require('axios');

router.post('/scan', auth, async (req, res) => {
  const { barcode } = req.body;
  if (!barcode) return res.status(400).json({ error: 'Barcode required' });

  try {
    // Try OpenFoodFacts API (global product database)
    const response = await axios.get(`https://world.openfoodfacts.org/api/v0/product/${barcode}.json`, { timeout: 3000 });
    if (response.data.status === 1) {
      const product = response.data.product;
      return res.json({
        found: true,
        name: product.product_name || 'Unknown product',
        brand: product.brands,
        image: product.image_url,
        price: null // price not available, user will enter
      });
    } else {
      return res.json({ found: false, message: 'Product not found. Please enter manually.' });
    }
  } catch (err) {
    return res.json({ found: false, message: 'Could not fetch product details. Enter manual price.' });
  }
});

module.exports = router;