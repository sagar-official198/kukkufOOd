const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;
const mongoDB = require('./db.js');


// Connect to MongoDB
mongoDB();

// Use CORS middleware properly
app.use(cors({
  origin: 'http://localhost:3000', // ✅ Use correct protocol
  credentials: true
}));

// Parse JSON
app.use(express.json());

// Routes
app.use('/api', require('./routers/CreateUser.js'));
app.use('/api', require('./routers/Displaydata.js'));


app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
