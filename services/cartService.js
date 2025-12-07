import Cart from "../models/cart_model.js";
import CustomResponse from "../utils/customresponse.js";

export const addToCart = async ({ userId, productId, quantity }) => {
  try {
    // Check whether cart exists for the user
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      // Create new cart
      cart = await Cart.create({
        userId,
        items: [{ productId, quantity }]
      });
    } else {
      // Check if product already exists in cart
      const existingProductIndex = cart.items.findIndex(
        (item) => item.productId.toString() === productId
      );

      if (existingProductIndex !== -1) {
        // If exists → update quantity
        cart.items[existingProductIndex].quantity += quantity;
      } else {
        // If not exists → push new item
        cart.items.push({ productId, quantity });
      }

      await cart.save();
    }

    return new CustomResponse()
      .statusCode(200)
      .message("Product added to cart successfully")
      .data({
       data: cart
      })
      .response(res);
  } catch (error) {
    return { error: error.message };
  }
};

export const getCart = async (userId) => {
  try {
    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return { message: "Cart is empty", cart: { userId, items: [] } };
    }

    return { cart };
  } catch (error) {
    return { error: error.message };
  }
};

export const removeItem = async ({ userId, productId }) => {
  try {
    const cart = await Cart.findOne({ userId });

    if (!cart) return { error: "Cart not found" };

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    await cart.save();

    return { message: "Item removed successfully", cart };
  } catch (error) {
    return { error: error.message };
  }
};

export const updateQuantity = async ({ userId, productId, quantity }) => {
  try {
    const cart = await Cart.findOne({ userId });
    if (!cart) return { error: "Cart not found" };

    const index = cart.items.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (index === -1) return { error: "Product not found in cart" };

    if (quantity <= 0) {
      // if quantity becomes 0 → remove item
      cart.items.splice(index, 1);
    } else {
      cart.items[index].quantity = quantity;
    }

    await cart.save();

    return { message: "Cart updated successfully", cart };
  } catch (error) {
    return { error: error.message };
  }
};

export const clearCart = async (userId) => {
  try {
    const cart = await Cart.findOne({ userId });

    if (!cart) return { error: "Cart not found" };

    cart.items = [];
    await cart.save();

    return { message: "Cart cleared successfully", cart };
  } catch (error) {
    return { error: error.message };
  }
};

