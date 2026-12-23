
const validateProfile = (req, res, next) => {
    const { name, email, professionalTitle, biography } = req.body;

    // Check if all required fields exist
    if (!name || !email || !professionalTitle || !biography) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required: name, email, professionalTitle, biography'
        });
    }

    // Check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Please provide a valid email address'
        });
    }

    // If everything is valid, continue
    next();
};

module.exports = validateProfile;
