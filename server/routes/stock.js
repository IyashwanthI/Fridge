const express = require('express');
const Stock = require('../models/Stock');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all stock items for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const stockItems = await Stock.find({ user: req.user._id })
      .sort({ expiration: 1, name: 1 });
    
    res.json(stockItems);
  } catch (error) {
    console.error('Get stock error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get stock item by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const stockItem = await Stock.findOne({ 
      _id: req.params.id, 
      user: req.user._id 
    });
    
    if (!stockItem) {
      return res.status(404).json({ message: 'Stock item not found' });
    }
    
    res.json(stockItem);
  } catch (error) {
    console.error('Get stock item error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new stock item
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, quantity, location, expiration } = req.body;

    // Validation
    if (!name || !quantity || !location || !expiration) {
      return res.status(400).json({ 
        message: 'Name, quantity, location, and expiration are required' 
      });
    }

    if (quantity < 0) {
      return res.status(400).json({ 
        message: 'Quantity must be non-negative' 
      });
    }

    const stockItem = new Stock({
      name,
      quantity,
      location,
      expiration: new Date(expiration),
      user: req.user._id
    });

    await stockItem.save();
    res.status(201).json(stockItem);
  } catch (error) {
    console.error('Create stock error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update stock item
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { name, quantity, location, expiration } = req.body;

    const stockItem = await Stock.findOne({ 
      _id: req.params.id, 
      user: req.user._id 
    });

    if (!stockItem) {
      return res.status(404).json({ message: 'Stock item not found' });
    }

    // Update fields
    if (name) stockItem.name = name;
    if (quantity !== undefined) {
      if (quantity < 0) {
        return res.status(400).json({ 
          message: 'Quantity must be non-negative' 
        });
      }
      stockItem.quantity = quantity;
    }
    if (location) stockItem.location = location;
    if (expiration) stockItem.expiration = new Date(expiration);

    await stockItem.save();
    res.json(stockItem);
  } catch (error) {
    console.error('Update stock error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete stock item
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const stockItem = await Stock.findOneAndDelete({ 
      _id: req.params.id, 
      user: req.user._id 
    });

    if (!stockItem) {
      return res.status(404).json({ message: 'Stock item not found' });
    }

    res.json({ message: 'Stock item deleted successfully' });
  } catch (error) {
    console.error('Delete stock error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get expiring items (within next 7 days)
router.get('/expiring/soon', authMiddleware, async (req, res) => {
  try {
    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);

    const expiringItems = await Stock.find({
      user: req.user._id,
      expiration: { $lte: sevenDaysFromNow }
    }).sort({ expiration: 1 });

    res.json(expiringItems);
  } catch (error) {
    console.error('Get expiring items error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
