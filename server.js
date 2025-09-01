//adding dependecies 
const express = require('express');
const mongoose = require('mongoose');
const path = require("path");
const authRoutes = require('./routes/auth');
const session = require('express-session'); 

const app = express();

// Middleware to parse JSON and form data 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'nikkigwapo12345678910',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } 
}));

//cache control for log out
app.use( (req, res, next) => {
  res.set('Cache-Control', 'no-store, must-revalidate, private');
  next();
});

// Serve static files from the 'views' folder
app.use(express.static(path.join(__dirname, 'views')));

// Serve static files from the 'public' folder
app.use('/public', express.static(path.join(__dirname, 'public')));

// Use authentication routes
app.use('/auth', authRoutes);

// Root route - serve the login page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

// Login route - serve the login page
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

// Dashboard route after successful login
app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'dashboard.html'));
});

// Dashboard route - now with user data
app.get('/dashboard', (req, res) => {
  if (!req.session.user) {
    return res.redirect('/');
  }
  
  console.log('Session user:', req.session.user); // Debug
  
  const fs = require('fs');
  const dashboardPath = path.join(__dirname, 'views', 'dashboard.html');
  
  fs.readFile(dashboardPath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading file:', err);
      return res.status(500).send('Error loading dashboard');
    }
    
    const user = req.session.user;
    console.log('Before replacement - Username:', user.username); // Debug
    console.log('Before replacement - Email:', user.email); // Debug
    
    const modifiedData = data
      .replace('{{username}}', user.username || 'User')
      .replace('{{email}}', user.email || 'No email')
      .replace('{{profileImage}}', user.profileImage ? `/public/uploads/${user.profileImage}` : '/public/default-avatar.jpg');
    
    console.log('After replacement - Data length:', modifiedData.length); // Debug
    res.send(modifiedData);
  });
});

// Logout route
app.get('/logout', (req, res) => {
  res.redirect('/');
});

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/ap-6")
  .then(() => console.log("Connected successfully to Database"))
  .catch(err => console.log("Error connecting to Database: ", err));

// Start the server
app.listen(3000, () => console.log("Server started at http://localhost:3000"));