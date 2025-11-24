import express from 'express';
import MenuItem from '../models/Menu.js';

const router = express.Router();

// GET /api/menu - list all menu items
router.get('/', async (req, res) => {
  try {
    const items = await MenuItem.find();
    res.json(items);
  } catch (error) {
    console.error('Error fetching menu:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
