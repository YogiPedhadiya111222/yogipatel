# Code Neuron Academy – Enquiry System

A Firebase backend project for handling enquiries from the Code Neuron Academy website using Cloud Functions, Express.js, and Firestore.

## Project Overview

This backend provides APIs to submit and retrieve enquiries for Code Neuron Academy courses. It validates form data, stores it in Firestore, and offers a clean REST API.

## Features

- **Submit Enquiry**: POST endpoint to create new enquiries with validation
- **Get All Enquiries**: GET endpoint to retrieve all submitted enquiries
- **Validation**: Comprehensive validation for required fields and options
- **Firestore Integration**: Stores data in 'enquiries' collection
- **Express.js**: RESTful API structure
- **Modular Code**: Separated controllers, routes, and database logic
- **Error Handling**: Proper error responses and logging

## Folder Structure

```
code-neuron-backend/
├── functions/
│   ├── index.js              # Main Firebase Function entry point
│   ├── inquiryController.js  # Business logic for enquiry operations
│   ├── db.js                 # Firestore database initialization
│   ├── routes.js             # API route definitions
│   └── package.json          # Dependencies and scripts
├── firebase.json             # Firebase project configuration
├── .firebaserc               # Firebase project settings
└── README.md                 # This file
```

## Setup Steps

### Prerequisites
- Node.js (v18 or higher)
- Firebase CLI
- Firebase project (code-neuron-website)

### 1. Install Firebase CLI
```bash
npm install -g firebase-tools
```

### 2. Login to Firebase
```bash
firebase login
```

### 3. Initialize Firebase Project
```bash
firebase init
```
Select:
- Functions
- Firestore
- Hosting (optional)

### 4. Install Dependencies
```bash
cd functions
npm install
```

### 5. Run Locally (Emulators)
```bash
firebase emulators:start
```
This starts the functions and Firestore emulators locally.

### 6. Deploy to Production
```bash
firebase deploy
```

## Firebase CLI Commands

- `firebase init` - Initialize Firebase project
- `firebase emulators:start` - Start local emulators
- `firebase deploy` - Deploy functions to production
- `firebase functions:log` - View function logs
- `firebase use --add` - Add another project

## API Endpoints

Base URL: `https://code-neuron-website.cloudfunctions.net/api`

### POST /api/inquiry
Creates a new enquiry.

**Request Body:**
```json
{
  "name": "Yogi",
  "mobile": "9876543210",
  "course": "AI Advanced",
  "status": "Student",
  "start": "Immediately",
  "city": "Rajkot",
  "mode": "Online"
}
```

**Response (201):**
```json
{
  "message": "Inquiry submitted successfully",
  "id": "auto_generated_id"
}
```

**Validation Rules:**
- `name`: Required, string
- `mobile`: Required, string
- `course`: Required, one of: "Fundamentals Of AI", "MS Office Suite (Excel / Word / PowerPoint)", "AI Advanced"
- `status`: Required, one of: "Student", "Working", "Other"
- `start`: Required, one of: "Immediately", "Within 1 Week", "Later"
- `city`: Optional, string
- `mode`: Required, one of: "Online", "Offline"
- `createdAt`: Auto-generated timestamp

### GET /api/inquiries
Retrieves all enquiries, ordered by creation date (newest first).

**Response (200):**
```json
[
  {
    "id": "doc_id",
    "name": "Yogi",
    "mobile": "9876543210",
    "course": "AI Advanced",
    "status": "Student",
    "start": "Immediately",
    "city": "Rajkot",
    "mode": "Online",
    "createdAt": {
      "_seconds": 1640995200,
      "_nanoseconds": 0
    }
  }
]
```

## Firestore Structure

**Collection:** `enquiries`

**Document Structure:**
```json
{
  "name": "string",
  "mobile": "string",
  "course": "string",
  "status": "string",
  "start": "string",
  "city": "string | null",
  "mode": "string",
  "createdAt": "timestamp"
}
```

## Notes

- Keep `serviceAccountKey.json` secure and never commit it to version control
- Use environment variables for sensitive data in production
- Test APIs locally using emulators before deploying
- Monitor function logs using `firebase functions:log`
- CORS is enabled for cross-origin requests

## Development

1. Make changes to code
2. Test locally: `firebase emulators:start`
3. Deploy: `firebase deploy`

For any issues, check Firebase console and function logs.