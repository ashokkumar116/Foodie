const Order = require('../models/Order');
const FoodItem = require('../models/FoodItem');

exports.placeOrder = async (req, res, next) => {
  try {
    const { items, address, phone } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Order must contain at least one item' });
    }
    if (!address) {
      return res.status(400).json({ success: false, message: 'Delivery address is required' });
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const food = await FoodItem.findById(item.foodItem);
      if (!food) {
        return res.status(404).json({ success: false, message: `Food item not found: ${item.foodItem}` });
      }
      if (!food.isAvailable) {
        return res.status(400).json({ success: false, message: `${food.name} is currently unavailable` });
      }

      const quantity = Math.max(1, parseInt(item.quantity));
      orderItems.push({
        foodItem: food._id,
        name: food.name,
        quantity,
        price: food.price,
      });
      totalAmount += food.price * quantity;
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalAmount,
      address,
      phone: phone || req.user.phone || '',
    });

    const populatedOrder = await Order.findById(order._id)
      .populate('items.foodItem', 'name image')
      .populate('user', 'name email');

    res.status(201).json({ success: true, message: 'Order placed successfully', data: { order: populatedOrder } });
  } catch (error) {
    next(error);
  }
};

exports.getMyOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [orders, total] = await Promise.all([
      Order.find({ user: req.user._id })
        .populate('items.foodItem', 'name image')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Order.countDocuments({ user: req.user._id }),
    ]);

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          currentPage: pageNum,
          totalPages: Math.ceil(total / limitNum),
          totalItems: total,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const filter = {};
    if (status && status !== 'All') {
      filter.status = status;
    }

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .populate('user', 'name email phone')
        .populate('items.foodItem', 'name image')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Order.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          currentPage: pageNum,
          totalPages: Math.ceil(total / limitNum),
          totalItems: total,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )
      .populate('user', 'name email')
      .populate('items.foodItem', 'name image');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({ success: true, message: 'Order status updated successfully', data: { order } });
  } catch (error) {
    next(error);
  }
};
