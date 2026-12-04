const router = require('express').Router();

const { signUp, getProfile, Login, verifyEmail, forgotPassword, resetPassword, resendOTP, changePassword, updateUser, uploadProfilePicture } = require('../controller/user')

const { authenticate } = require('../middleware/authentication')

const upload = require('../middleware/multer')

const {
    registerValidation,
    sendOtpValidation,
    verifyOtpValidation,
    loginValidation,
    forgotPasswordValidation,
    resetPasswordValidation,
    changePasswordValidation,
    updateProfileValidation,
    validate,
  } = require('../middleware/validation');

router.post('/signup', validate(registerValidation), signUp)

router.post('/login', validate(loginValidation), Login)

router.get('/getall', authenticate, getProfile)

router.post('/forgot-password', validate(forgotPasswordValidation), forgotPassword)

router.post('/reset-password', validate(resetPasswordValidation), resetPassword)

router.post('/verify-account', validate(verifyOtpValidation), verifyEmail)

router.post('/resend-otp', validate(sendOtpValidation), resendOTP)

router.post('/change-password', authenticate, validate(changePasswordValidation), changePassword)

router.patch('/uploadprofile-picture', authenticate, upload.single('profilePicture'), uploadProfilePicture)

router.patch('/update-user', authenticate, validate(updateProfileValidation), updateUser)

module.exports = router;