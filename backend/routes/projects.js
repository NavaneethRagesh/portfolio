const express = require('express');
const router = express.Router();
// const supabase = require('../config/supabase'); // Uncomment when Supabase is set up

// Get all projects
router.get('/', async (req, res) => {
    // const { data, error } = await supabase.from('projects').select('*');
    // if (error) return res.status(500).json({ error: error.message });
    // res.json(data);
    res.json([{ id: 1, title: 'Sample Project', description: 'Coming soon' }]);
});

module.exports = router;
