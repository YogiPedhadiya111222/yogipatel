const functions = require('firebase-functions');
const express = require('express');
const cors = require('cors');
const routes = require('./routes');

const app = express();

// Middleware
app.use(cors({ origin: true }));
app.use(express.json());

// Routes
app.use('/api', routes);

// Export the Express app as a Firebase Function
exports.api = functions.https.onRequest(app);