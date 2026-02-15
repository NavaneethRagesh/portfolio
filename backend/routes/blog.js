const express = require('express');
const router = express.Router();
// const supabase = require('../config/supabase');

// Get all posts
router.get('/', async (req, res) => {
    res.json([{ id: 1, title: 'Welcome to my blog', content: 'Coming soon...' }]);
});

module.exports = router;
