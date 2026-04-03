const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const products = [
  {
    name: "Super Hero Action Set",
    description: "Amazing superhero action figures with accessories",
    price: 29.99,
    originalPrice: 39.99,
    image: "🦸‍♂️",
    category: "Action Figures",
    badge: "Sale",
    rating: 4.5,
    reviews: 128,
    stockQuantity: 50
  },
  {
    name: "Learning Tablet Pro",
    description: "Educational tablet for kids with interactive games",
    price: 49.99,
    originalPrice: null,
    image: "📱",
    category: "Educational Toys",
    badge: "New",
    rating: 4.8,
    reviews: 256,
    stockQuantity: 100
  },
  {
    name: "Giant Teddy Bear",
    description: "Soft and cuddly giant teddy bear",
    price: 34.99,
    originalPrice: 44.99,
    image: "🧸",
    category: "Dolls & Plush",
    badge: "Popular",
    rating: 4.7,
    reviews: 89,
    stockQuantity: 75
  },
  {
    name: "Mega Building Set",
    description: "1000+ piece construction building set",
    price: 79.99,
    originalPrice: null,
    image: "🏗️",
    category: "Building Blocks",
    badge: "Bestseller",
    rating: 4.9,
    reviews: 342,
    stockQuantity: 60
  },
  {
    name: "RC Racing Car",
    description: "High-speed remote control racing car",
    price: 59.99,
    originalPrice: 69.99,
    image: "🏎️",
    category: "Remote Control",
    badge: "Sale",
    rating: 4.6,
    reviews: 167,
    stockQuantity: 45
  },
  {
    name: "Strategy Board Game",
    description: "Family-friendly strategy board game",
    price: 24.99,
    originalPrice: null,
    image: "🎯",
    category: "Board Games",
    badge: null,
    rating: 4.4,
    reviews: 203,
    stockQuantity: 80
  },
  {
    name: "Princess Doll Collection",
    description: "Beautiful princess doll with accessories",
    price: 39.99,
    originalPrice: 49.99,
    image: "👸",
    category: "Dolls & Plush",
    badge: "Sale",
    rating: 4.8,
    reviews: 145,
    stockQuantity: 55
  },
  {
    name: "Science Lab Kit",
    description: "Complete science experiment kit for kids",
    price: 44.99,
    originalPrice: null,
    image: "🔬",
    category: "Educational Toys",
    badge: "New",
    rating: 4.7,
    reviews: 98,
    stockQuantity: 70
  },
  {
    name: "Robot Transformer",
    description: "Transforming robot action figure",
    price: 54.99,
    originalPrice: 64.99,
    image: "🤖",
    category: "Action Figures",
    badge: "Sale",
    rating: 4.6,
    reviews: 187,
    stockQuantity: 40
  },
  {
    name: "Magic Building Blocks",
    description: "Magnetic building blocks set",
    price: 32.99,
    originalPrice: null,
    image: "🧱",
    category: "Building Blocks",
    badge: "Popular",
    rating: 4.5,
    reviews: 234,
    stockQuantity: 90
  },
  {
    name: "Musical Keyboard",
    description: "Kids musical keyboard with lights",
    price: 45.99,
    originalPrice: 55.99,
    image: "🎹",
    category: "Educational Toys",
    badge: "Sale",
    rating: 4.7,
    reviews: 156,
    stockQuantity: 65
  },
  {
    name: "Dinosaur Figure Set",
    description: "Realistic dinosaur figures collection",
    price: 27.99,
    originalPrice: null,
    image: "🦕",
    category: "Action Figures",
    badge: "Bestseller",
    rating: 4.8,
    reviews: 312,
    stockQuantity: 85
  },
  {
    name: "RC Drone Pro",
    description: "Advanced RC drone with camera",
    price: 89.99,
    originalPrice: 109.99,
    image: "🚁",
    category: "Remote Control",
    badge: "New",
    rating: 4.9,
    reviews: 178,
    stockQuantity: 30
  },
  {
    name: "Puzzle Master Set",
    description: "1000+ piece jigsaw puzzle collection",
    price: 19.99,
    originalPrice: null,
    image: "🧩",
    category: "Board Games",
    badge: null,
    rating: 4.4,
    reviews: 267,
    stockQuantity: 100
  },
  {
    name: "Baby Doll Care Set",
    description: "Baby doll with care accessories",
    price: 36.99,
    originalPrice: 46.99,
    image: "👶",
    category: "Dolls & Plush",
    badge: "Sale",
    rating: 4.6,
    reviews: 142,
    stockQuantity: 50
  },
  {
    name: "Art & Craft Kit",
    description: "Complete art and craft supplies set",
    price: 29.99,
    originalPrice: null,
    image: "🎨",
    category: "Educational Toys",
    badge: "Popular",
    rating: 4.7,
    reviews: 198,
    stockQuantity: 75
  },
  {
    name: "Space Rocket Ship",
    description: "Interactive space rocket toy with sounds",
    price: 64.99,
    originalPrice: 74.99,
    image: "🚀",
    category: "Action Figures",
    badge: "New",
    rating: 4.8,
    reviews: 223,
    stockQuantity: 45
  },
  {
    name: "Construction Truck Set",
    description: "Construction vehicle toy set",
    price: 42.99,
    originalPrice: null,
    image: "🚜",
    category: "Building Blocks",
    badge: null,
    rating: 4.5,
    reviews: 189,
    stockQuantity: 60
  },
  {
    name: "RC Monster Truck",
    description: "All-terrain RC monster truck",
    price: 67.99,
    originalPrice: 79.99,
    image: "🚙",
    category: "Remote Control",
    badge: "Sale",
    rating: 4.7,
    reviews: 201,
    stockQuantity: 35
  },
  {
    name: "Chess & Checkers Set",
    description: "Classic chess and checkers board game",
    price: 22.99,
    originalPrice: null,
    image: "♟️",
    category: "Board Games",
    badge: "Bestseller",
    rating: 4.6,
    reviews: 167,
    stockQuantity: 80
  },
  {
    name: "Unicorn Plush Toy",
    description: "Magical unicorn stuffed animal",
    price: 31.99,
    originalPrice: 39.99,
    image: "🦄",
    category: "Dolls & Plush",
    badge: "Popular",
    rating: 4.9,
    reviews: 289,
    stockQuantity: 70
  },
  {
    name: "Robot Coding Kit",
    description: "Learn coding with this robot kit",
    price: 89.99,
    originalPrice: null,
    image: "⚙️",
    category: "Educational Toys",
    badge: "New",
    rating: 4.8,
    reviews: 134,
    stockQuantity: 40
  }
];

const importData = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('✅ Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Product.deleteMany();
    console.log('✅ Data Destroyed Successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}