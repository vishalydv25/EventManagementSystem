
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('./models/User');
const Item = require('./models/Item');

const app = express();
app.use(cors());
app.use(express.json());

// CONNECT DB
mongoose.connect('mongodb://127.0.0.1:27017/event_system')
  .then(() => console.log('✅ Connected to LOCAL MongoDB'))
  .catch(err => console.log('❌ Connection Error:', err));
const JWT_SECRET = 'your_super_secret_key';

// --- AUTH ROUTES ---

// Register (Supports User and Vendor Sign Up)
app.post('/api/register', async (req, res) => {
  const { name, email, password, role, category } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ 
      name, 
      email, 
      password: hashedPassword, 
      role, 
      category: role === 'vendor' ? category : undefined 
    });
    await user.save();
    res.json({ status: 'ok' });
  } catch (error) {
    res.json({ status: 'error', error: 'Duplicate Email' });
  }
});

// Login (Unified for all roles - redirects on frontend)
app.post('/api/login', async (req, res) => {
  const { userId, password } = req.body; // Using email as UserID
  const user = await User.findOne({ email: userId });
  if (!user) return res.json({ status: 'error', error: 'User not found' });

  if (await bcrypt.compare(password, user.password)) {
    const token = jwt.sign({ id: user._id, role: user.role, name: user.name }, JWT_SECRET);
    return res.json({ status: 'ok', token, role: user.role, name: user.name });
  }
  res.json({ status: 'error', error: 'Invalid Password' });
});

// --- ADMIN ROUTES (Maintenance) ---

// Update Membership (Requirement: Admin Only)
app.post('/api/admin/membership', async (req, res) => {
  const { vendorEmail, duration } = req.body;
  
  // Calculate expiry
  let monthsToAdd = duration === '6 months' ? 6 : duration === '1 year' ? 12 : 24;
  let expiry = new Date();
  expiry.setMonth(expiry.getMonth() + monthsToAdd);

  try {
    const vendor = await User.findOneAndUpdate(
      { email: vendorEmail, role: 'vendor' },
      { membership: { active: true, type: duration, expiryDate: expiry } },
      { new: true }
    );
    if (!vendor) return res.json({ status: 'error', error: 'Vendor not found' });
    res.json({ status: 'ok', vendor });
  } catch (e) {
    res.json({ status: 'error', error: e.message });
  }
});

// --- VENDOR ROUTES ---

app.post('/api/items', async (req, res) => {
  const { token, name, price, image } = req.body;
  try {
    const user = jwt.verify(token, JWT_SECRET);
    if (user.role !== 'vendor') return res.json({ status: 'error', error: 'Unauthorized' });

    const item = new Item({ vendorId: user.id, name, price, image });
    await item.save();
    res.json({ status: 'ok' });
  } catch (e) {
    res.json({ status: 'error', error: 'Invalid Token' });
  }
});

app.get('/api/items/:vendorId', async (req, res) => {
  const items = await Item.find({ vendorId: req.params.vendorId });
  res.json(items);
});

// --- USER ROUTES ---
// Get all vendors
app.get('/api/vendors', async (req, res) => {
  const vendors = await User.find({ role: 'vendor' });
  res.json(vendors);
});

app.listen(5000, () => console.log('Server running on 5000'));