const User = require("../model/User");

// Registering and saving data to the database
exports.register = async (req, res) => {
    // Requesting data from the body AND the uploaded file
    const { username, email, password } = req.body;
    const profileImage = req.file ? req.file.filename : null; // Get the uploaded image filename

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.redirect('/register.html?error=Username already exists');
        }

        // Check if email already exists
        const existingEmail = await User.findOne({ email });
        if (existingEmail) {
            return res.redirect('/register.html?error=Email already registered');
        }

        // Creating a new user instance WITH the image filename
        const user = new User({ 
            username, 
            email, 
            password, 
            profileImage // Save the image filename to database
        });

        // Saving user
        await user.save();
        res.redirect('/?success=Registration successful. Please login.');
    } catch (error) {
        res.redirect('/register.html?error=Error registering user');
    }
};

exports.login = async (req, res) => {
    const { username, password } = req.body;
    
    try {
        const user = await User.findOne({ username });
        
        if (!user) {
            return res.redirect('/?error=Invalid username');
        }
        
        if (user.password !== password) {
            return res.redirect('/?error=Invalid password');
        }
        req.session.user = user;
        
        res.redirect('/dashboard');
    } catch (error) {
        res.redirect('/?error=Error during login');
    }
};