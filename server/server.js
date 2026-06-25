const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Import routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Enable CORS
app.use(cors());

// Body parser
app.use(express.json());

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Root route for API description
app.get('/', (req, res) => {
  res.json({ message: 'E-Commerce API is running...' });
});

// Auto-seed database if empty
const Product = require('./models/Product');
const autoSeedProducts = async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      const seedProducts = [
        {
          name: 'Premium Wireless Headphones',
          description: 'Experience studio-quality sound with active noise cancellation, 40-hour battery life, and ultra-comfortable memory foam earcups.',
          price: 9999,
          category: 'Electronics',
          stock: 15,
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
        },
        {
          name: 'Mechanical Gaming Keyboard',
          description: 'Tactile mechanical blue switches with customizable per-key RGB backlighting, durable aluminum top frame, and dedicated media controls.',
          price: 5499,
          category: 'Electronics',
          stock: 10,
          image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80',
        },
        {
          name: 'Minimalist Leather Backpack',
          description: 'Handcrafted from full-grain water-resistant leather. Features a padded laptop compartment (up to 15.6") and concealed security pockets.',
          price: 3499,
          category: 'Fashion',
          stock: 8,
          image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop&q=80',
        },
        {
          name: 'Stainless Steel Smartwatch',
          description: 'Track your health and workouts with advanced heart rate sensors, sleep analysis, built-in GPS, and up to 7 days of active battery life.',
          price: 12999,
          category: 'Electronics',
          stock: 12,
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
        },
        {
          name: 'Ergonomic Office Chair',
          description: 'High-back desk chair featuring adjustable 3D armrests, dynamic lumbar support, and breathable mesh back for peak comfort.',
          price: 18999,
          category: 'Home & Living',
          stock: 5,
          image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&auto=format&fit=crop&q=80',
        },
        {
          name: 'Premium Soy Wax Candle',
          description: 'Infuse your space with notes of warm amber, sandalwood, and sweet vanilla. Hand-poured into a reusable ceramic jar. Burns for 50 hours.',
          price: 999,
          category: 'Home & Living',
          stock: 20,
          image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&auto=format&fit=crop&q=80',
        },
        {
          name: 'Unisex Cotton Hoodie',
          description: 'Spun from an ultra-soft organic cotton blend. Heavyweight fabric with relaxed fit, pouch pocket, and ribbed cuffs for timeless wear.',
          price: 2499,
          category: 'Fashion',
          stock: 25,
          image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&auto=format&fit=crop&q=80',
        },
        {
          name: 'Automatic Espresso Machine',
          description: 'Create barista-quality espresso drinks at home. Features 15-bar pressure pump, integrated milk frother, and customizable brewing parameters.',
          price: 38999,
          category: 'Home & Living',
          stock: 3,
          image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&auto=format&fit=crop&q=80',
        }
      ];
      await Product.insertMany(seedProducts);
      console.log('Database seeded successfully with initial products!');
    }
  } catch (error) {
    console.error('Error seeding products:', error.message);
  }
};

// Run the auto-seed function
autoSeedProducts();

// Error middlewares
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
