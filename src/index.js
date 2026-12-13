require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const healthRoutes = require('./routes/health.routes');
const marketRoutes = require('./routes/market.routes');

const app = express();

app.use(express.json());
app.use(express.static('public'));

// Rutas
app.use('/api/health', healthRoutes);
app.use('/api/market', marketRoutes);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Servidor en http://localhost:${PORT}`);
    });
});