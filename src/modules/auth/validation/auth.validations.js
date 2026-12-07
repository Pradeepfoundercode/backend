export const validateRegister = (req, res, next) => {
    const { name, email, password } = req.body;

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Name is required"
        });
    }

    if (name.trim().length > 100) {
        return res.status(400).json({
            success: false,
            message: "Name cannot exceed 100 characters"
        });
    }

    if (typeof email !== "string" || !email.trim()) {
        return res.status(400).json({
            success: false,
            message: "Email is required"
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email"
        });
    }

    if (typeof password !== "string" || password.length < 6) {
        return res.status(400).json({
            success: false,
            message: "Password must be at least 6 characters"
        });
    }

    if (Buffer.byteLength(password, "utf8") > 72) {
        return res.status(400).json({
            success: false,
            message: "Password cannot exceed 72 bytes"
        });
    }

    next();
};



export const validateLogin = (req, res, next) => {
    const { email, password } = req.body;

    if (typeof email !== "string" || !email.trim()) {
        return res.status(400).json({
            success: false,
            message: "Email is required"
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email"
        });
    }

    if (typeof password !== "string" || !password) {
        return res.status(400).json({
            success: false,
            message: "Password is required"
        });
    }

    next();
};