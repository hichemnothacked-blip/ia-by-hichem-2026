// Copyright ©2025 Hicham. All rights reserved.

// --- 1. Import Required Libraries ---
// We use 'express' to create a simple server to host our portfolio.
// We use 'path' and 'url' to correctly locate our website files.
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

// --- 2. Server Setup ---
const app = express();
const port = process.env.PORT || 3000; // Use port from environment or default to 3000

// Helpers to get the current directory name (required for ES Modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- 4. Middleware ---
// This tells Express to automatically handle JSON data in requests.
app.use(express.json());

// --- 5. Define Routes ---

// This tells the server to make all files in the current directory available (like style.css)
app.use(express.static(__dirname));

// This route serves your main 'index.html' page when someone visits your website.
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// --- 6. Global Error Handling Middleware ---
// This middleware will catch any errors that occur in your routes.
// It's a safety net to ensure your server always sends back a predictable JSON error.
app.use((err, req, res, next) => {
  console.error('An unexpected error occurred:', err);
  res.status(500).json({ error: 'An internal server error occurred.' });
});

// --- 7. Start the Server ---
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  console.log('Your Portfolio is ready!');
});
