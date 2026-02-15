const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// Send email
router.post('/', async (req, res) => {
    const { name, email, message } = req.body;

    // Verify inputs
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    // TODO: Configure transporter
    // const transporter = nodemailer.createTransport({ ... });

    console.log('Contact form submitted:', { name, email, message });
    res.json({ message: 'Message sent successfully!' });
});

module.exports = router;
