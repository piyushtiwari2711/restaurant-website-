import express from 'express';
import Contact from '../models/Contact.js';

const router = express.Router();

// POST /api/contact - submit a contact message
router.post('/', async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json({ message: 'Message received', contact });
  } catch (error) {
    console.error('Error saving contact message:', error.message);
    res.status(400).json({ message: 'Invalid data', error: error.message });
  }
});

export default router;
