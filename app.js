app.use(express.json());

const express = require('express');
const profileRoutes = require('./routes/profileRoutes');
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger); // Logging custom middleware

app.use('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

app.use('/api/profile', profileRoutes); // module Profile routes

app.use((req, res) => {
    res.status(404).json({ 
        error: 'Not Found',
        message: `Route ${req.method} ${req.originalUrl} does not found` });
});

app.use(errorHandler); // Error handling middleware (4 args is required for express)

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});