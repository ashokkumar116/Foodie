require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const FoodItem = require('./models/FoodItem');
const Order = require('./models/Order');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await FoodItem.deleteMany({});
    await Order.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@foodie.com',
      password: 'admin123',
      role: 'admin',
      address: '123 Admin Street, Food City',
      phone: '9876543210',
    });

    const regularUser = await User.create({
      name: 'John Doe',
      email: 'user@foodie.com',
      password: 'user123',
      role: 'user',
      address: '456 User Avenue, Flavor Town',
      phone: '9876543211',
    });

    const regularUser2 = await User.create({
      name: 'Jane Smith',
      email: 'jane@foodie.com',
      password: 'user123',
      role: 'user',
      address: '789 Foodie Lane, Taste City',
      phone: '9876543212',
    });

    console.log('✅ Users created');

    // Create food items
    const foodItems = await FoodItem.insertMany([
      // Pizza
      {
        name: 'Margherita Pizza',
        description: 'Classic pizza with fresh mozzarella, tomato sauce, and basil leaves on a thin crispy crust.',
        price: 299,
        category: 'Pizza',
        rating: 4.5,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Pepperoni Supreme',
        description: 'Loaded with double pepperoni, mozzarella cheese, and our signature spicy tomato sauce.',
        price: 449,
        category: 'Pizza',
        rating: 4.7,
        image: '',
        isAvailable: true,
      },
      {
        name: 'BBQ Chicken Pizza',
        description: 'Smoky BBQ sauce topped with grilled chicken, red onions, cilantro, and gouda cheese.',
        price: 499,
        category: 'Pizza',
        rating: 4.3,
        image: '',
        isAvailable: true,
      },
      // Burgers
      {
        name: 'Classic Smash Burger',
        description: 'Double smashed patties with American cheese, pickles, onions, and special sauce.',
        price: 249,
        category: 'Burger',
        rating: 4.6,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Truffle Mushroom Burger',
        description: 'Angus beef patty with sautéed mushrooms, truffle aioli, Swiss cheese, and arugula.',
        price: 399,
        category: 'Burger',
        rating: 4.8,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Spicy Jalapeño Burger',
        description: 'Crispy fried chicken with jalapeños, pepper jack cheese, and chipotle mayo.',
        price: 329,
        category: 'Burger',
        rating: 4.2,
        image: '',
        isAvailable: true,
      },
      // Sushi
      {
        name: 'Dragon Roll',
        description: 'Shrimp tempura inside, topped with avocado, eel sauce, and sesame seeds.',
        price: 599,
        category: 'Sushi',
        rating: 4.9,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Salmon Nigiri Set',
        description: 'Premium fresh salmon slices on seasoned sushi rice. Set of 6 pieces.',
        price: 449,
        category: 'Sushi',
        rating: 4.7,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Rainbow Roll',
        description: 'California roll topped with assorted sashimi including tuna, salmon, and yellowtail.',
        price: 649,
        category: 'Sushi',
        rating: 4.6,
        image: '',
        isAvailable: true,
      },
      // Indian
      {
        name: 'Butter Chicken',
        description: 'Tender chicken in a rich, creamy tomato-based curry with aromatic spices. Served with naan.',
        price: 349,
        category: 'Indian',
        rating: 4.8,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Paneer Tikka Masala',
        description: 'Grilled cottage cheese cubes in a spiced tomato gravy with bell peppers and onions.',
        price: 299,
        category: 'Indian',
        rating: 4.5,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Biryani Royal',
        description: 'Fragrant basmati rice layered with tender meat, saffron, caramelized onions, and whole spices.',
        price: 379,
        category: 'Indian',
        rating: 4.9,
        image: '',
        isAvailable: true,
      },
      // Chinese
      {
        name: 'Kung Pao Chicken',
        description: 'Wok-tossed chicken with peanuts, dried chilies, and Sichuan peppercorns in a savory sauce.',
        price: 329,
        category: 'Chinese',
        rating: 4.4,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Dim Sum Platter',
        description: 'Assorted steamed dumplings including har gow, siu mai, and crystal shrimp. 12 pieces.',
        price: 499,
        category: 'Chinese',
        rating: 4.6,
        image: '',
        isAvailable: true,
      },
      // Pasta
      {
        name: 'Truffle Carbonara',
        description: 'Creamy egg-based sauce with pancetta, parmesan, black pepper, and truffle oil on spaghetti.',
        price: 449,
        category: 'Pasta',
        rating: 4.7,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Penne Arrabbiata',
        description: 'Penne in a spicy tomato sauce with garlic, red chili flakes, and fresh basil.',
        price: 299,
        category: 'Pasta',
        rating: 4.3,
        image: '',
        isAvailable: true,
      },
      // Desserts
      {
        name: 'Molten Lava Cake',
        description: 'Warm chocolate cake with a gooey molten center, served with vanilla ice cream.',
        price: 249,
        category: 'Desserts',
        rating: 4.9,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Tiramisu',
        description: 'Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream.',
        price: 279,
        category: 'Desserts',
        rating: 4.6,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Mango Cheesecake',
        description: 'Creamy cheesecake topped with fresh mango puree and seasonal fruit garnish.',
        price: 299,
        category: 'Desserts',
        rating: 4.5,
        image: '',
        isAvailable: true,
      },
      // Drinks
      {
        name: 'Mango Smoothie',
        description: 'Fresh alphonso mangoes blended with yogurt, honey, and a touch of cardamom.',
        price: 149,
        category: 'Drinks',
        rating: 4.4,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Iced Matcha Latte',
        description: 'Premium Japanese matcha whisked with oat milk over ice. Naturally sweetened.',
        price: 199,
        category: 'Drinks',
        rating: 4.3,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Fresh Watermelon Juice',
        description: 'Cold-pressed watermelon with a hint of lime and mint. Refreshingly natural.',
        price: 129,
        category: 'Drinks',
        rating: 4.2,
        image: '',
        isAvailable: true,
      },
      // Salads
      {
        name: 'Caesar Salad',
        description: 'Crisp romaine lettuce, parmesan shavings, croutons, and classic Caesar dressing.',
        price: 229,
        category: 'Salads',
        rating: 4.3,
        image: '',
        isAvailable: true,
      },
      {
        name: 'Mediterranean Bowl',
        description: 'Quinoa, grilled halloumi, cherry tomatoes, cucumber, olives, and lemon herb dressing.',
        price: 299,
        category: 'Salads',
        rating: 4.5,
        image: '',
        isAvailable: true,
      },
    ]);

    console.log(`✅ ${foodItems.length} Food items created`);

    // Create sample orders
    const statuses = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
    const orders = [];

    // Generate orders spread over the last 30 days
    for (let i = 0; i < 25; i++) {
      const user = i % 3 === 0 ? regularUser2 : regularUser;
      const numItems = Math.floor(Math.random() * 3) + 1;
      const selectedItems = [];
      let total = 0;

      for (let j = 0; j < numItems; j++) {
        const randomFood = foodItems[Math.floor(Math.random() * foodItems.length)];
        const qty = Math.floor(Math.random() * 3) + 1;
        selectedItems.push({
          foodItem: randomFood._id,
          name: randomFood.name,
          quantity: qty,
          price: randomFood.price,
        });
        total += randomFood.price * qty;
      }

      const daysAgo = Math.floor(Math.random() * 30);
      const orderDate = new Date();
      orderDate.setDate(orderDate.getDate() - daysAgo);
      orderDate.setHours(Math.floor(Math.random() * 14) + 8); // 8am-10pm

      orders.push({
        user: user._id,
        items: selectedItems,
        totalAmount: total,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        address: user.address,
        phone: user.phone,
        createdAt: orderDate,
        updatedAt: orderDate,
      });
    }

    await Order.insertMany(orders);
    console.log(`✅ ${orders.length} Orders created`);

    console.log('\n🎉 Seed completed successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Admin Login: admin@foodie.com / admin123');
    console.log('User Login:  user@foodie.com / user123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedData();
