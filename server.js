const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());

/* ─────────────────────────────
   STATIC IMAGES (IMPORTANT)
───────────────────────────── */
app.use('/pics', express.static(path.join(__dirname, 'pics')));

/* ─────────────────────────────
   PRODUCTS DATA
   (IMPORTANT: use RELATIVE PATH)
───────────────────────────── */
const products = [
  // Gadgets
  { id:1, name:'Wireless Headphones', desc:'High quality wireless sound.', price:1999, tag:'HOT', category:'Gadgets', stars:4.5, img:'/pics/headphones.jpg' },
  { id:2, name:'Smart Watch', desc:'Track fitness and notifications.', price:2599, tag:'HOT', category:'Gadgets', stars:4.6, img:'/pics/watch.jpg' },
  { id:3, name:'Bluetooth Speaker', desc:'Compact speaker with rich bass.', price:899, tag:'NEW', category:'Gadgets', stars:4.3, img:'/pics/speaker.jpg' },
  { id:4, name:'Wireless Earbuds', desc:'True wireless earbuds.', price:1299, tag:'SALE', category:'Gadgets', stars:4.1, img:'/pics/earbuds.jpg' },
  { id:5, name:'Portable Charger', desc:'10,000mAh power bank.', price:699, tag:null, category:'Gadgets', stars:4.0, img:'/pics/powerbank.jpg' },

  // Fashion
  { id:6, name:'Casual Sneakers', desc:'Comfortable everyday shoes.', price:1499, tag:'SALE', category:'Fashion', stars:4.2, img:'/pics/sneakers.jpg' },
  { id:7, name:'Denim Jacket', desc:'Classic denim jacket.', price:2199, tag:null, category:'Fashion', stars:4.4, img:'/pics/denim.jpg' },
  { id:8, name:'Hoodie', desc:'Soft fleece hoodie.', price:999, tag:'HOT', category:'Fashion', stars:4.0, img:'/pics/hoodie.jpg' },
  { id:9, name:'Sunglasses', desc:'UV-protection shades.', price:599, tag:null, category:'Fashion', stars:4.1, img:'/pics/sunglasses.jpg' },
  { id:10, name:'Leather Belt', desc:'Premium leather belt.', price:499, tag:null, category:'Fashion', stars:4.2, img:'/pics/belt.jpg' },

  // School
  { id:11, name:'Backpack', desc:'Durable backpack.', price:1299, tag:'SALE', category:'School', stars:4.3, img:'/pics/backpack.jpg' },
  { id:12, name:'Notebook Set', desc:'Set of notebooks.', price:249, tag:null, category:'School', stars:4.0, img:'/pics/notebooks.jpg' },
  { id:13, name:'Pen Set', desc:'Smooth gel pens.', price:149, tag:null, category:'School', stars:4.1, img:'/pics/pens.jpg' },
  { id:14, name:'USB Flash Drive', desc:'64GB USB.', price:399, tag:'HOT', category:'School', stars:4.2, img:'/pics/flashdrive.jpg' },
  { id:15, name:'Calculator', desc:'Scientific calculator.', price:1799, tag:null, category:'School', stars:4.4, img:'/pics/calculator.jpg' },

  // Home
  { id:16, name:'Desk Lamp', desc:'Adjustable lamp.', price:899, tag:null, category:'Home', stars:4.3, img:'/pics/desklamp.jpg' },
  { id:17, name:'Ceramic Mug', desc:'Minimalist mug.', price:249, tag:null, category:'Home', stars:4.0, img:'/pics/mug.jpg' },
  { id:18, name:'Throw Pillow', desc:'Decor pillow.', price:599, tag:'SALE', category:'Home', stars:4.1, img:'/pics/pillow.jpg' },
  { id:19, name:'Scented Candle', desc:'Calming scent.', price:349, tag:null, category:'Home', stars:4.2, img:'/pics/candle.jpg' },
  { id:20, name:'Knife Set', desc:'3-piece knives.', price:1299, tag:'HOT', category:'Home', stars:4.5, img:'/pics/knives.jpg' },

  // Lifestyle
  { id:21, name:'Yoga Mat', desc:'Non-slip mat.', price:799, tag:null, category:'Lifestyle', stars:4.2, img:'/pics/yogamat.jpg' },
  { id:22, name:'Water Bottle', desc:'Keeps drinks cold.', price:599, tag:'NEW', category:'Lifestyle', stars:4.4, img:'/pics/waterbottle.jpg' },
  { id:23, name:'Straw Kit', desc:'Reusable straw.', price:199, tag:null, category:'Lifestyle', stars:4.0, img:'/pics/straws.jpg' },
  { id:24, name:'Planner 2026', desc:'Daily planner.', price:399, tag:null, category:'Lifestyle', stars:4.1, img:'/pics/planner.jpg' },
  { id:25, name:'Fitness Band', desc:'Activity tracker.', price:1099, tag:'HOT', category:'Lifestyle', stars:4.0, img:'/pics/fitnessband.jpg' }
];
/* ─────────────────────────────
   CART + ORDERS
───────────────────────────── */
let cart = [];
let orders = [];

/* ─────────────────────────────
   ROUTES
───────────────────────────── */

// API test
app.get('/', (req, res) => {
  res.send('ShopSmart API Running 🚀');
});

// GET PRODUCTS
app.get('/products', (req, res) => {
  res.json(products);
});

// GET CART
app.get('/cart', (req, res) => {
  res.json(cart);
});

// ADD TO CART
app.post('/cart', (req, res) => {
  const { id, name, price, img } = req.body;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
    return res.json({ message: 'Updated', cart });
  }

  cart.push({ id, name, price, img, quantity: 1 });

  res.json({ message: 'Added', cart });
});

// REMOVE ITEM
app.post('/cart/remove', (req, res) => {
  const { id } = req.body;
  cart = cart.filter(item => item.id !== id);

  res.json({ message: 'Removed', cart });
});

// UPDATE QUANTITY
app.post('/cart/update', (req, res) => {
  const { id, quantity } = req.body;

  const item = cart.find(i => i.id === id);

  if (item) {
    item.quantity = quantity;
    return res.json({ message: 'Updated', cart });
  }

  res.status(404).json({ message: 'Item not found' });
});

// PLACE ORDER
app.post('/order', (req, res) => {
  const { customer, items, total } = req.body;

  if (!customer || !items || items.length === 0) {
    return res.status(400).json({ message: 'Invalid order' });
  }

  const order = {
    id: Date.now(),
    customer,
    items,
    total,
    createdAt: new Date()
  };

  orders.push(order);
  cart = [];

  res.json({ message: 'Order placed', order });
});

// CLEAR CART
app.delete('/cart', (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared' });
});

/* ─────────────────────────────
   START SERVER (RAILWAY READY)
───────────────────────────── */
const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API running on port ${PORT}`);
});