const express = require('express');
const { createInquiry, getAllInquiries } = require('./inquiryController');

const router = express.Router();

// POST /api/inquiry
router.post('/inquiry', createInquiry);

// GET /api/inquiries
router.get('/inquiries', getAllInquiries);

module.exports = router;