require('dotenv').config()
const express = require('express');
const recipeRoutes = require('./v1/routes/recipeRoutes');
const app = express();
const cors = require('cors');
const authRoutes = require('./v1/routes/authRoutes');
const dashRoutes = require('./v1/routes/dashRoutes');


// Middleware
app.use(cors());
app.use(express.json());

//Routes
app.use('/v1/recipes', recipeRoutes);
app.use('/v1/auth', authRoutes);
app.use('/v1/dash', dashRoutes);




app.listen(3001, () => {console.log('Server running on port 3001');});