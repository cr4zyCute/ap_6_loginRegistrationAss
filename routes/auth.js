const express = require("express");
const path = require("path");
const router = express.Router();
const authController = require("../controller/authController");
const upload = require("../config/multer"); 


router.post("/register",upload.single('profileImage'), authController.register);
router.post("/login", authController.login);

router.get("/logout", (req, res) => {
    res.redirect('/');
});

router.get('/user-data', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  res.json({
    username: req.session.user.username,
    email: req.session.user.email,
    profileImage: req.session.user.profileImage
  });
});
module.exports = router;