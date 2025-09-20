const validateRegistration = (req, res, next) => {
    const { fullname, email, phone, password, role } = req.body;
    const errors = [];

    // 2-100 chars, letters, spaces, hyphens, apostrophes only
    if (!fullname || !/^[a-zA-Z\s\-']{2,100}$/.test(fullname)) {
        errors.push('Invalid full name format');
    }

    // email
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!email || !emailRegex.test(email)) {
        errors.push('Invalid email format');
    }

    // 8+ chars, uppercase, lowercase, number, special char
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!password || !passwordRegex.test(password)) {
        errors.push('Password must be at least 8 characters and contain uppercase, lowercase, number, and special character');
    }

    // validate international phone number
    const phoneRegex = /^\+?[0-9]{7,15}$/;
    if (!phone || !phoneRegex.test(phone)) {
        errors.push('Invalid phone number format (supports international formats, e.g. +61412345678)');
    }

    // must be  one of the roles below
    const validRoles = ['admin', 'chef', 'manager'];
    if (!role || !validRoles.includes(role)) {
        errors.push('Invalid role selected');
    }

    if (errors.length > 0) {
        return res.render('register.ejs', { 
            error: errors.join(', '),
            formData: req.body 
        });
    }

    next();
};

module.exports = validateRegistration;
