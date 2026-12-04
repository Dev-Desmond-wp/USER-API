const Joi = require("joi");

const registerValidation = Joi.object({
    fullName: Joi.string().min(3).max(50).required()
        .messages({
            "string.empty": "Full name is required",
            "string.min": "Full name must be at least 3 characters",
            "string.max": "Full name cannot exceed 50 characters",
            "any.required": "Full name is required"
        }),

    email: Joi.string().email().required()
        .messages({
            "string.empty": "Email is required",
            "string.email": "Enter a valid email address",
            "any.required": "Email is required"
        }),

    password: Joi.string().min(8).required()
        .messages({
            "string.empty": "Password is required",
            "string.min": "Password must be at least 8 characters",
            "any.required": "Password is required"
        }),

    confirmPassword: Joi.string().valid(Joi.ref("password")).required()
        .messages({
            "any.only": "Passwords do not match",
            "any.required": "Confirm password is required"
        })
});

const sendOtpValidation = Joi.object({
    email: Joi.string().email().required()
        .messages({
            "string.empty": "Email is required",
            "string.email": "Enter a valid email address",
            "any.required": "Email is required"
        })
});

// 3. Verify OTP validation
const verifyOtpValidation = Joi.object({
    email: Joi.string().email().required()
        .messages({
            "string.empty": "Email is required",
            "string.email": "Enter a valid email address",
            "any.required": "Email is required"
        }),

    otp: Joi.string().length(6).pattern(/^[0-9]+$/).required()
        .messages({
            "string.empty": "OTP is required",
            "string.length": "OTP must contain exactly 6 digits",
            "string.pattern.base": "OTP must contain numbers only",
            "any.required": "OTP is required"
        })
});

const loginValidation = Joi.object({
    email: Joi.string().email().required()
        .messages({
            "string.empty": "Email is required",
            "string.email": "Enter a valid email address",
            "any.required": "Email is required"
        }),

    password: Joi.string().required()
        .messages({
            "string.empty": "Password is required",
            "any.required": "Password is required"
        })
});

const forgotPasswordValidation = Joi.object({
    email: Joi.string().email().required()
        .messages({
            "string.empty": "Email is required",
            "string.email": "Enter a valid email address",
            "any.required": "Email is required"
        })
});

const resetPasswordValidation = Joi.object({
    email: Joi.string().email().required()
        .messages({
            "string.empty": "Email is required",
            "string.email": "Enter a valid email address",
            "any.required": "Email is required"
        }),

    otp: Joi.string().length(6).pattern(/^[0-9]+$/).required()
        .messages({
            "string.empty": "OTP is required",
            "string.length": "OTP must contain exactly 6 digits",
            "string.pattern.base": "OTP must contain numbers only",
            "any.required": "OTP is required"
        }),

    newPassword: Joi.string().min(8).required()
        .messages({
            "string.empty": "New password is required",
            "string.min": "New password must be at least 8 characters",
            "any.required": "New password is required"
        }),

    confirmPassword: Joi.string().valid(Joi.ref("newPassword")).required()
        .messages({
            "any.only": "Passwords do not match",
            "any.required": "Confirm password is required"
        })
});

const changePasswordValidation = Joi.object({
    oldPassword: Joi.string().required()
        .messages({
            "string.empty": "Old password is required",
            "any.required": "Old password is required"
        }),

    newPassword: Joi.string().min(8).required()
        .messages({
            "string.empty": "New password is required",
            "string.min": "New password must be at least 8 characters",
            "any.required": "New password is required"
        }),

    confirmPassword: Joi.string().valid(Joi.ref("newPassword")).required()
        .messages({
            "any.only": "Passwords do not match",
            "any.required": "Confirm password is required"
        })
});

const updateProfileValidation = Joi.object({
    fullName: Joi.string().min(3).max(50).optional()
        .messages({
            "string.empty": "Full name cannot be empty",
            "string.min": "Full name must be at least 3 characters",
            "string.max": "Full name cannot exceed 50 characters"
        }),

    email: Joi.string().email().optional()
        .messages({
            "string.empty": "Email cannot be empty",
            "string.email": "Enter a valid email address"
        })
});

const validate = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({
                message: error.details[0].message
            });
        }
        next();
    };
};

module.exports = {
    registerValidation,
    sendOtpValidation,
    verifyOtpValidation,
    loginValidation,
    forgotPasswordValidation,
    resetPasswordValidation,
    changePasswordValidation,
    updateProfileValidation,
    validate
};
