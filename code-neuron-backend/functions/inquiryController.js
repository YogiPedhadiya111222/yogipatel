const { db } = require('./db');
const admin = require('firebase-admin');

// Valid options
const validCourses = ['Fundamentals Of AI', 'MS Office Suite (Excel / Word / PowerPoint)', 'AI Advanced'];
const validStatuses = ['Student', 'Working', 'Other'];
const validStarts = ['Immediately', 'Within 1 Week', 'Later'];
const validModes = ['Online', 'Offline'];

const createInquiry = async (req, res) => {
  console.log('Received POST /api/inquiry request:', req.body);

  try {
    const { name, mobile, course, status, start, city, mode } = req.body;

    // Validation
    if (!name || typeof name !== 'string') {
      return res.status(400).json({ error: 'Name is required and must be a string' });
    }
    if (!mobile || typeof mobile !== 'string') {
      return res.status(400).json({ error: 'Mobile is required and must be a string' });
    }
    if (!course || !validCourses.includes(course)) {
      return res.status(400).json({ error: `Course is required and must be one of: ${validCourses.join(', ')}` });
    }
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ error: `Status is required and must be one of: ${validStatuses.join(', ')}` });
    }
    if (!start || !validStarts.includes(start)) {
      return res.status(400).json({ error: `Start is required and must be one of: ${validStarts.join(', ')}` });
    }
    if (!mode || !validModes.includes(mode)) {
      return res.status(400).json({ error: `Mode is required and must be one of: ${validModes.join(', ')}` });
    }
    if (city && typeof city !== 'string') {
      return res.status(400).json({ error: 'City must be a string if provided' });
    }

    // Save to Firestore
    const inquiryRef = db.collection('enquiries').doc();
    await inquiryRef.set({
      name,
      mobile,
      course,
      status,
      start,
      city: city || null,
      mode,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });

    console.log('Inquiry submitted successfully with ID:', inquiryRef.id);

    res.status(201).json({
      message: 'Inquiry submitted successfully',
      id: inquiryRef.id
    });
  } catch (error) {
    console.error('Error creating inquiry:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getAllInquiries = async (req, res) => {
  console.log('Received GET /api/inquiries request');

  try {
    const snapshot = await db.collection('enquiries').orderBy('createdAt', 'desc').get();
    const inquiries = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    console.log(`Retrieved ${inquiries.length} inquiries`);

    res.status(200).json(inquiries);
  } catch (error) {
    console.error('Error retrieving inquiries:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { createInquiry, getAllInquiries };