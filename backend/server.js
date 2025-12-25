import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';

// Database Connection
import Connection from './database/db.js';

// Routes
import Router from './routes/routes.js';

// Configuration
dotenv.config();

const app = express();
const PORT = 8000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ extended: true }));
app.use(bodyParser.urlencoded({ extended: true }));

// Route Handling
app.use('/', Router);

// Database Initialization
const username = process.env.DB_USERNAME;
const password = process.env.DB_PASSWORD;

Connection(username, password);

// Start Server
app.listen(PORT, () => console.log(`Server is running successfully on PORT ${PORT}`));