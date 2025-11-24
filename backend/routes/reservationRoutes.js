import express from 'express';
import Reservation from '../models/Reservation.js';

const router = express.Router();

// POST /api/reservations - create a new reservation
router.post('/', async (req, res) => {
  try {
    const reservation = new Reservation(req.body);
    await reservation.save();
    res.status(201).json({ message: 'Reservation created', reservation });
  } catch (error) {
    console.error('Error creating reservation:', error.message);
    res.status(400).json({ message: 'Invalid data', error: error.message });
  }
});

export default router;
