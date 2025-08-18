const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const app = express();
const resumeRoutes = require('./routes/resume');
const authRoutes = require('./routes/auth');



const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

app.use('/api', resumeRoutes); 
app.use('/api', authRoutes);  
// Routes
app.use('/api/resume', resumeRoutes);
app.use('/api/auth', authRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
