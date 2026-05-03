const FoodItem = require('../models/FoodItem');

exports.getAllFoods = async (req, res, next) => {
  try {
    const {
      search,
      category,
      sort,
      page = 1,
      limit = 12,
      minPrice,
      maxPrice,
      available,
    } = req.query;

    const filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (available !== undefined) {
      filter.isAvailable = available === 'true';
    }

    let sortOption = { createdAt: -1 };
    if (sort) {
      switch (sort) {
        case 'price_asc': sortOption = { price: 1 }; break;
        case 'price_desc': sortOption = { price: -1 }; break;
        case 'rating_desc': sortOption = { rating: -1 }; break;
        case 'rating_asc': sortOption = { rating: 1 }; break;
        case 'name_asc': sortOption = { name: 1 }; break;
        case 'name_desc': sortOption = { name: -1 }; break;
        default: sortOption = { createdAt: -1 };
      }
    }

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [foods, total] = await Promise.all([
      FoodItem.find(filter).sort(sortOption).skip(skip).limit(limitNum),
      FoodItem.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        foods,
        pagination: {
          currentPage: pageNum,
          totalPages: Math.ceil(total / limitNum),
          totalItems: total,
          itemsPerPage: limitNum,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getFoodById = async (req, res, next) => {
  try {
    const food = await FoodItem.findById(req.params.id);
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }
    res.json({ success: true, data: { food } });
  } catch (error) {
    next(error);
  }
};

exports.createFood = async (req, res, next) => {
  try {
    const { name, description, price, category, rating, isAvailable } = req.body;
    const foodData = {
      name,
      description,
      price: Number(price),
      category,
      rating: rating ? Number(rating) : 0,
      isAvailable: isAvailable !== undefined ? isAvailable === 'true' || isAvailable === true : true,
    };
    if (req.file) {
      foodData.image = `/uploads/${req.file.filename}`;
    }
    const food = await FoodItem.create(foodData);
    res.status(201).json({ success: true, message: 'Food item created successfully', data: { food } });
  } catch (error) {
    next(error);
  }
};

exports.updateFood = async (req, res, next) => {
  try {
    const { name, description, price, category, rating, isAvailable } = req.body;
    const food = await FoodItem.findById(req.params.id);
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }
    if (name) food.name = name;
    if (description) food.description = description;
    if (price !== undefined) food.price = Number(price);
    if (category) food.category = category;
    if (rating !== undefined) food.rating = Number(rating);
    if (isAvailable !== undefined) food.isAvailable = isAvailable === 'true' || isAvailable === true;
    if (req.file) {
      food.image = `/uploads/${req.file.filename}`;
    }
    await food.save();
    res.json({ success: true, message: 'Food item updated successfully', data: { food } });
  } catch (error) {
    next(error);
  }
};

exports.deleteFood = async (req, res, next) => {
  try {
    const food = await FoodItem.findByIdAndDelete(req.params.id);
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }
    res.json({ success: true, message: 'Food item deleted successfully' });
  } catch (error) {
    next(error);
  }
};

exports.getCategories = async (req, res, next) => {
  try {
    const categories = await FoodItem.distinct('category');
    res.json({ success: true, data: { categories } });
  } catch (error) {
    next(error);
  }
};
