const { User } = require('../models'); // Sequelize model
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { comparePassword } = require('../middleware/Auth');

class AuthController {

  // REGISTER
  async register(req, res) {
    try {
      const { email, password } = req.body;

      // Email exists check
      const existingUser = await User.findOne({
        where: { email }
      });

      if (existingUser) {
        return res.status(400).json({
          message: "Validation error",
          errors: ["User already exists with this email"]
        });
      }

      // Password validation
      if (!password) {
        return res.status(400).json({
          message: "Validation error",
          errors: ["Password is required"]
        });
      }

      if (password.length < 8) {
        return res.status(400).json({
          message: "Validation error",
          errors: ["Password should be at least 8 characters long"]
        });
      }

      // Image check
      //   if (!req.file) {
      //     return res.status(400).json({
      //       message: "Validation error",
      //       errors: ["Profile image is required"]
      //     });
      //   }

      // Hash password
      const salt = bcrypt.genSaltSync(10);
      const hashedPassword = bcrypt.hashSync(password, salt);

      // Create user
      const user = await User.create({
        ...req.body,
        password: hashedPassword,
        // image: req.file.path
      });

      // sendEmailVerificationOTP(req, user); // same logic

      res.status(201).json({
        success: true,
        message: "Registration successfully",
        user
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Server error",
        error: error.message
      });
    }
  }

  // LOGIN
  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          message: "All fields are required"
        });
      }

      const user = await User.findOne({
        where: { email }
      });

      if (!user) {
        return res.status(400).json({
          message: "User not found"
        });
      }

      const isMatch = comparePassword(password, user.password);

      if (!isMatch) {
        return res.status(400).json({
          message: "Invalid credentials"
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone
        },
        process.env.API_KEY,
        { expiresIn: '1d' }
      );

      res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone
        },
        token
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Server error"
      });
    }
  }

  // DASHBOARD
  async dashboard(req, res) {
    try {
      if (!req.user) {
        return res.status(401).json({
          message: "Unauthorized"
        });
      }

      res.status(200).json({
        message: "Welcome to dashboard",
        user: req.user
      });

    } catch (error) {
      res.status(500).json({
        message: "Server error"
      });
    }
  }
}

module.exports = new AuthController();
