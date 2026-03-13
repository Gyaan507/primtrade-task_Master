const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./src/config/db');
const authRoutes = require('./src/routes/authRoutes');
const taskRoutes = require('./src/routes/taskRoutes');



dotenv.config();

connectDB();

const app = express();

// Middleware
app.use(cors()); 
app.use(express.json()); 
app.use((req, res, next) => {
    console.log(`Incoming request: ${req.method} ${req.url}`);
    next();
});
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks',taskRoutes)

app.get('/', (req, res) => {
    res.send('API is running...');
});



const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});