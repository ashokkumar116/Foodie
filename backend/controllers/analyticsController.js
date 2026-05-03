const Order = require('../models/Order');

exports.getOrdersOverTime = async (req, res, next) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const data = await Order.aggregate([
      { $match: { createdAt: { $gte: thirtyDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 },
          revenue: { $sum: '$totalAmount' },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      success: true,
      data: {
        labels: data.map((d) => d._id),
        orders: data.map((d) => d.count),
        revenue: data.map((d) => d.revenue),
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getTopSelling = async (req, res, next) => {
  try {
    const data = await Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.name',
          totalQuantity: { $sum: '$items.quantity' },
          totalRevenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } },
        },
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 10 },
    ]);

    res.json({
      success: true,
      data: {
        labels: data.map((d) => d._id),
        quantities: data.map((d) => d.totalQuantity),
        revenue: data.map((d) => d.totalRevenue),
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getRevenue = async (req, res, next) => {
  try {
    const revenueByStatus = await Order.aggregate([
      { $group: { _id: '$status', total: { $sum: '$totalAmount' }, count: { $sum: 1 } } },
      { $sort: { total: -1 } },
    ]);

    const totalRevenue = await Order.aggregate([
      { $match: { status: { $ne: 'Cancelled' } } },
      { $group: { _id: null, total: { $sum: '$totalAmount' }, count: { $sum: 1 } } },
    ]);

    const revenueByCategory = await Order.aggregate([
      { $unwind: '$items' },
      {
        $lookup: {
          from: 'fooditems',
          localField: 'items.foodItem',
          foreignField: '_id',
          as: 'foodDetails',
        },
      },
      { $unwind: { path: '$foodDetails', preserveNullAndEmptyArrays: true } },
      {
        $group: {
          _id: { $ifNull: ['$foodDetails.category', 'Unknown'] },
          total: { $sum: { $multiply: ['$items.price', '$items.quantity'] } },
          count: { $sum: '$items.quantity' },
        },
      },
      { $sort: { total: -1 } },
    ]);

    res.json({
      success: true,
      data: {
        totalRevenue: totalRevenue[0]?.total || 0,
        totalOrders: totalRevenue[0]?.count || 0,
        byStatus: {
          labels: revenueByStatus.map((d) => d._id),
          values: revenueByStatus.map((d) => d.total),
          counts: revenueByStatus.map((d) => d.count),
        },
        byCategory: {
          labels: revenueByCategory.map((d) => d._id),
          values: revenueByCategory.map((d) => d.total),
          counts: revenueByCategory.map((d) => d.count),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getSummary = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [totalOrders, todayOrders, totalRevenue, pendingOrders] = await Promise.all([
      Order.countDocuments(),
      Order.countDocuments({ createdAt: { $gte: today } }),
      Order.aggregate([
        { $match: { status: { $ne: 'Cancelled' } } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } },
      ]),
      Order.countDocuments({ status: 'Pending' }),
    ]);

    res.json({
      success: true,
      data: {
        totalOrders,
        todayOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        pendingOrders,
      },
    });
  } catch (error) {
    next(error);
  }
};
