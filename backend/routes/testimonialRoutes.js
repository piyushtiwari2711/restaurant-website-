import express from 'express';
import Testimonial from '../models/Testimonial.js';

const router = express.Router();

// GET /api/testimonials - list all testimonials
router.get('/', async (req, res) => {
  try {
    const items = await Testimonial.find();
    res.json(items);
  } catch (error) {
    console.error('Error fetching testimonials:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
