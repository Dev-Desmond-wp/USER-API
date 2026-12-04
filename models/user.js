const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    otp: {
      type: String
    },
    otpExpiresAt: {
      type: Date
    },
    profilePicture: {
      imagePath: {
        type: String,
        defualt: null
      },
      imageId: {
        type: String,
        defualt: null
      },
    },
  },
  { timestamps: true }
);

const userModel = mongoose.model('User', userSchema);


module.exports = userModel