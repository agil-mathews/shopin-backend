import  Order  from "../models/order_model.js";
import  Cart  from "../models/cart_model.js";

export const createOrderService = async (userId, shippingAddress, paymentMethod) => {

  const cart = await Cart.findOne({ user: userId }).populate("items.product");

  if (!cart || cart.items.length === 0) {
    throw new Error("Cart is empty");
  }

  const orderItems = cart.items.map((item) => ({
    product: item.product._id,
    quantity: item.quantity,
    price: item.product.price
  }));

  const totalAmount = orderItems.reduce((sum, item) =>
    sum + item.quantity * item.price
  , 0);

  const order = new Order({
    user: userId,
    items: orderItems,
    shippingAddress,
    paymentMethod: paymentMethod || "COD",
    totalAmount,
  });

  await order.save();

  // Clear cart
  cart.items = [];
  await cart.save();

  return order;
};



export const getUserOrdersService = async (userId) => {
  return await Order.find({ user: userId }).sort({ createdAt: -1 });
};



export const getOrderByIdService = async (orderId) => {
  const order = await Order.findById(orderId).populate("items.product");
  if (!order) throw new Error("Order not found");
  return order;
};



export const updateOrderStatusService = async (orderId, status) => {
  const order = await Order.findByIdAndUpdate(
    orderId,
    { status },
    { new: true }
  );

  if (!order) throw new Error("Order not found");

  return order;
};
