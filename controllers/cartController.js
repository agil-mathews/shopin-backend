import {
  getCart,
  removeItem,
  updateQuantity,
  clearCart,
} from "../services/cartService.js";

export const addToCartController = async (req, res) => {
  const { userId, productId, quantity } = req.body;

  console.log("CART BODY:", req.body);

  try {
    const result = await addToCart({ userId, productId, quantity });

    if (result.error) {
      return res.status(400).json({ error: result.error });
    }

    return res.status(201).json(result);
  } catch (error) {
    console.error("ADD TO CART ERROR:", error.message);

    return res.status(500).json({ message: "Error adding product" });
  }
};

export const getCartController = async (req, res) => {
  const { userId } = req.params;
  try {
    const result = await getCart(userId);

    if (result.error) return res.status(400).json({ error: result.error });

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ error: "Error fetching cart" });
  }
};

export const removeItemController = async (req, res) => {
  const { userId, productId } = req.body;

  try {
    const result = await removeItem({ userId, productId });

    if (result.error) return res.status(400).json({ error: result.error });

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ error: "Error removing item" });
  }
};

export const updateQuantityController = async (req, res) => {
  const { userId, productId, quantity } = req.body;

  try {
    const result = await updateQuantity({ userId, productId, quantity });

    if (result.error) return res.status(400).json({ error: result.error });

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ error: "Error updating quantity" });
  }
};

export const clearCartController = async (req, res) => {
  const { userId } = req.body;

  try {
    const result = await clearCart(userId);

    if (result.error) return res.status(400).json({ error: result.error });

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ error: "Error clearing cart" });
  }
};

