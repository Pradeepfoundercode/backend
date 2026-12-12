// export const validateRegister = (req, res, next) => {
//     const {
//         name,
//         email,
//         password,
//         phone,
//         profile_image,
//         dob,
//         gender
//     } = req.body;

//     if (typeof name !== "string" || !name.trim()) {
//         return res.status(400).json({
//             success: false,
//             message: "Name is required"
//         });
//     }

//     if (name.trim().length > 100) {
//         return res.status(400).json({
//             success: false,
//             message: "Name cannot exceed 100 characters"
//         });
//     }

//     if (typeof email !== "string" || !email.trim()) {
//         return res.status(400).json({
//             success: false,
//             message: "Email is required"
//         });
//     }

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(email.trim())) {
//         return res.status(400).json({
//             success: false,
//             message: "Please enter a valid email"
//         });
//     }

//     if (typeof password !== "string" || password.length < 6) {
//         return res.status(400).json({
//             success: false,
//             message: "Password must be at least 6 characters"
//         });
//     }

//     if (Buffer.byteLength(password, "utf8") > 72) {
//         return res.status(400).json({
//             success: false,
//             message: "Password cannot exceed 72 bytes"
//         });
//     }

//     // Optional phone
//     if (
//         phone !== undefined &&
//         phone !== null &&
//         phone !== "" &&
//         (typeof phone !== "string" || !/^[0-9+]{7,15}$/.test(phone))
//     ) {
//         return res.status(400).json({
//             success: false,
//             message: "Please enter a valid phone number"
//         });
//     }

//     // Optional profile image
//     if (
//         profile_image !== undefined &&
//         profile_image !== null &&
//         profile_image !== "" &&
//         (typeof profile_image !== "string" || profile_image.length > 255)
//     ) {
//         return res.status(400).json({
//             success: false,
//             message: "Invalid profile image URL"
//         });
//     }


//    // Optional date of birth validation
// if (dob !== undefined && dob !== null && dob !== "") {

//     if (
//         typeof dob !== "string" ||
//         !/^\d{4}-\d{2}-\d{2}$/.test(dob)
//     ) {
//         return res.status(400).json({
//             success: false,
//             message: "DOB must be in YYYY-MM-DD format"
//         });
//     }

//     const [year, month, day] = dob.split("-").map(Number);

//     const date = new Date(Date.UTC(year, month - 1, day));

//     const isValidDate =
//         date.getUTCFullYear() === year &&
//         date.getUTCMonth() === month - 1 &&
//         date.getUTCDate() === day;

//     if (!isValidDate) {
//         return res.status(400).json({
//             success: false,
//             message: "Please enter a valid date of birth"
//         });
//     }
// }

//     // Optional gender
//     if (
//         gender !== undefined &&
//         gender !== null &&
//         gender !== "" &&
//         !["male", "female", "other"].includes(gender)
//     ) {
//         return res.status(400).json({
//             success: false,
//             message: "Gender must be male, female or other"
//         });
//     }

//     next();
// };




export const validateRegister = (req, res, next) => {
    const {
        name,
        email,
        password,
        phone,
        profile_image,
        dob,
        gender
    } = req.body;

    // Required: Name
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

    // Required: Email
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

    // Required: Password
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

    // Required: Phone
    if (
        typeof phone !== "string" ||
        !/^[0-9+]{7,15}$/.test(phone)
    ) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid phone number"
        });
    }

    // Optional: Profile Image
    if (
        profile_image !== undefined &&
        profile_image !== null &&
        profile_image !== ""
    ) {
        if (
            typeof profile_image !== "string" ||
            profile_image.length > 255
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid profile image URL"
            });
        }
    }

    // Optional: Date of Birth
    if (dob !== undefined && dob !== null && dob !== "") {

        if (
            typeof dob !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(dob)
        ) {
            return res.status(400).json({
                success: false,
                message: "DOB must be in YYYY-MM-DD format"
            });
        }

        const [year, month, day] = dob.split("-").map(Number);

        const date = new Date(Date.UTC(year, month - 1, day));

        const isValidDate =
            date.getUTCFullYear() === year &&
            date.getUTCMonth() === month - 1 &&
            date.getUTCDate() === day;

        if (!isValidDate) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid date of birth"
            });
        }
    }

    // Optional: Gender
    if (
        gender !== undefined &&
        gender !== null &&
        gender !== ""
    ) {
        if (!["male", "female", "other"].includes(gender)) {
            return res.status(400).json({
                success: false,
                message: "Gender must be male, female or other"
            });
        }
    }

    next();
};


// Login Validation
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



// Update Profile Validation
export const validateUpdateProfile = (req, res, next) => {

    const {
        name,
        email,
        phone,
        profile_image,
        dob,
        gender
    } = req.body;

    const allowedFields = [
        "name",
        "email",
        "phone",
        "profile_image",
        "dob",
        "gender"
    ];

    // Check unsupported fields
    const invalidFields = Object.keys(req.body).filter(
        (key) => !allowedFields.includes(key)
    );

    if (invalidFields.length > 0) {
        return res.status(400).json({
            success: false,
            message: `Invalid fields: ${invalidFields.join(", ")}`
        });
    }

    // At least one field required
    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({
            success: false,
            message: "At least one field is required"
        });
    }

    // Name validation
    if (name !== undefined) {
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
    }

    // Email validation
    if (email !== undefined) {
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
    }

    // Phone validation
    if (phone !== undefined && phone !== null && phone !== "") {
        if (
            typeof phone !== "string" ||
            !/^[0-9+]{7,15}$/.test(phone)
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid phone number"
            });
        }
    }

    // Profile image validation
    if (
        profile_image !== undefined &&
        profile_image !== null &&
        profile_image !== ""
    ) {
        if (
            typeof profile_image !== "string" ||
            profile_image.length > 255
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid profile image URL"
            });
        }
    }

    // DOB validation
    if (dob !== undefined && dob !== null && dob !== "") {

        if (
            typeof dob !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(dob)
        ) {
            return res.status(400).json({
                success: false,
                message: "DOB must be in YYYY-MM-DD format"
            });
        }

        const [year, month, day] = dob.split("-").map(Number);

        const date = new Date(Date.UTC(year, month - 1, day));

        const isValidDate =
            date.getUTCFullYear() === year &&
            date.getUTCMonth() === month - 1 &&
            date.getUTCDate() === day;

        if (!isValidDate) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid date of birth"
            });
        }
    }

    // Gender validation
    if (
        gender !== undefined &&
        gender !== null &&
        gender !== "" &&
        !["male", "female", "other"].includes(gender)
    ) {
        return res.status(400).json({
            success: false,
            message: "Gender must be male, female or other"
        });
    }

    next();
};




// Get Users Query Validation
export const validateGetUsers = (req, res, next) => {
    const {
        search = "",
        role = "",
        gender = "",
        page = "1",
        limit = "10"
    } = req.query;

    // Search validation
    if (typeof search !== "string" || search.trim().length > 100) {
        return res.status(400).json({
            success: false,
            message: "Invalid search value"
        });
    }

    // Role validation
    if (typeof role !== "string" || role.trim().length > 50) {
        return res.status(400).json({
            success: false,
            message: "Invalid role"
        });
    }

    // Gender validation
    if (
        typeof gender !== "string" ||
        (gender && !["male", "female", "other"].includes(gender))
    ) {
        return res.status(400).json({
            success: false,
            message: "Gender must be male, female or other"
        });
    }

    // Page validation
    const parsedPage = Number(page);

    if (
        !/^[1-9]\d*$/.test(String(page)) ||
        !Number.isSafeInteger(parsedPage)
    ) {
        return res.status(400).json({
            success: false,
            message: "Page must be a valid positive integer"
        });
    }

    // Limit validation
    const parsedLimit = Number(limit);

    if (
        !/^[1-9]\d*$/.test(String(limit)) ||
        !Number.isSafeInteger(parsedLimit) ||
        parsedLimit > 100
    ) {
        return res.status(400).json({
            success: false,
            message: "Limit must be between 1 and 100"
        });
    }

    // Attach validated query
    req.userQuery = {
        search: search.trim(),
        role: role.trim(),
        gender,
        page: parsedPage,
        limit: parsedLimit
    };

    next();
};



