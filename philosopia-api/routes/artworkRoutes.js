import express from 'express';
import { listByType } from '../db/content.js';

const router = express.Router();

// @desc    Get all artworks
// @route   GET /api/artworks
// @access  Public
router.get('/', async (req, res) => {
    try {
        res.json(await listByType('artwork'));
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;
