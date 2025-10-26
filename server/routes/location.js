const express = require('express');
const Location = require('../models/Location');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all locations for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const locations = await Location.find({ user: req.user._id })
      .sort({ name: 1 });
    
    res.json(locations);
  } catch (error) {
    console.error('Get locations error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new location
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Location name is required' });
    }

    const location = new Location({
      name: name.trim(),
      user: req.user._id
    });

    await location.save();
    res.status(201).json(location);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ 
        message: 'Location with this name already exists' 
      });
    }
    console.error('Create location error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update location
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Location name is required' });
    }

    const location = await Location.findOne({ 
      _id: req.params.id, 
      user: req.user._id 
    });

    if (!location) {
      return res.status(404).json({ message: 'Location not found' });
    }

    location.name = name.trim();
    await location.save();
    res.json(location);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ 
        message: 'Location with this name already exists' 
      });
    }
    console.error('Update location error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete location
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const location = await Location.findOneAndDelete({ 
      _id: req.params.id, 
      user: req.user._id 
    });

    if (!location) {
      return res.status(404).json({ message: 'Location not found' });
    }

    res.json({ message: 'Location deleted successfully' });
  } catch (error) {
    console.error('Delete location error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
