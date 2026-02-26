let cart = [];

exports.getCart = (req, res) => {
  res.json(cart);
};

exports.addToCart = (req, res) => {
  const { productId, quantity } = req.body;

  const item = {
    id: cart.length + 1,
    productId,
    quantity
  };

  cart.push(item);
  res.status(201).json(item);
};