import {
  createOrderService,
  getUserOrdersService,
  getOrderByIdService,
  updateOrderStatusService,
} from "../services/orderService.js";


// Create Order
export const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { shippingAddress, paymentMethod } = req.body;

    const order = await createOrderService(userId, shippingAddress, paymentMethod);

    return res.status(201).json(order);

  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};


// Get Logged-in User Orders
export const getMyOrders = async (req, res) => {
  try {
    const orders = await getUserOrdersService(req.user.id);
    return res.json(orders);

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};


// Get Single Order
export const getOrderById = async (req, res) => {
  try {
    const order = await getOrderByIdService(req.params.id);
    return res.json(order);

  } catch (error) {
    return res.status(404).json({ error: error.message });
  }
};


// Update Order Status (Admin)
export const updateOrderStatus = async (req, res) => {
  try {
    const order = await updateOrderStatusService(req.params.id, req.body.status);
    return res.json(order);

  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};
