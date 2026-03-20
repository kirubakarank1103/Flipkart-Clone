const router = require('express').Router();
const Cart = require('../models/Cart');

// Get cart
router.get('/:userId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.params.userId })
      .populate('items.product');
    res.json(cart);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Add to cart
router.post('/', async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = await Cart.create({
        user: userId,
        items: [{ product: productId, quantity }]
      });
    } else {
      const exists = cart.items.find(
        (item) => item.product.toString() === productId
      );
      if (exists) {
        exists.quantity += quantity;
      } else {
        cart.items.push({ product: productId, quantity });
      }
      await cart.save();
    }
    res.json(cart);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;