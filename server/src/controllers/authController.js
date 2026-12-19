const validator = require("validator");
const User = require("../models/User");
const RefreshToken = require("../models/RefreshToken");
const bcrypt = require("bcryptjs");

const {
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
  getRefreshTokenExpiry,
  REFRESH_TOKEN_EXPIRES_IN_DAYS
} = require("../utils/tokenUtils");

// Refresh-token cookie configuration
const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/api/auth",
  maxAge: REFRESH_TOKEN_EXPIRES_IN_DAYS * 24 * 60 * 60 * 1000
};

// Cookie-clearing options must match the original cookie scope.
const clearRefreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/api/auth"
};

// Generate access token and store refresh-token hash
const issueAuthTokens = async (userId, res) => {
  const accessToken = generateAccessToken(userId);
  const refreshToken = generateRefreshToken();

  await RefreshToken.create({
    user: userId,
    tokenHash: hashRefreshToken(refreshToken),
    expiresAt: getRefreshTokenExpiry()
  });

  res.cookie("refreshToken", refreshToken, refreshCookieOptions);

  return accessToken;
};

// Password complexity validation
const isStrongPassword = (password) => {
  const strongPassword =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,72}$/;

  return (
    strongPassword.test(password) &&
    Buffer.byteLength(password, "utf8") <= 72
  );
};

// Register user
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid input format"
      });
    }

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedName.length < 2 || normalizedName.length > 50) {
      return res.status(400).json({
        success: false,
        message: "Name must contain 2 to 50 characters"
      });
    }

    if (!validator.isEmail(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address"
      });
    }

    if (!isStrongPassword(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must contain at least 8 characters, including uppercase, lowercase, number and special character. Maximum 72 UTF-8 bytes."
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name: normalizedName,
      email: normalizedEmail,
      password: hashedPassword
    });

    const accessToken = await issueAuthTokens(user._id, res);

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      token: accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Registration error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred"
    });
  }
};

// Login user
const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    if (
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid input format"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!validator.isEmail(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address"
      });
    }

    const user = await User.findOne({
      email: normalizedEmail
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const accessToken = await issueAuthTokens(user._id, res);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token: accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred"
    });
  }
};

// Refresh access token and rotate refresh token
const refresh = async (req, res) => {
  try {
    const oldToken = req.cookies?.refreshToken;

    if (!oldToken) {
      return res.status(401).json({
        success: false,
        message: "Refresh token missing. Please log in again."
      });
    }

    const oldTokenHash = hashRefreshToken(oldToken);

    const existingToken = await RefreshToken.findOne({
      tokenHash: oldTokenHash
    });

    if (!existingToken) {
      res.clearCookie("refreshToken", clearRefreshCookieOptions);

      return res.status(401).json({
        success: false,
        message: "Invalid refresh token. Please log in again."
      });
    }

    // Detect reuse of an already-revoked token.
    // This implementation revokes all refresh sessions for that user.
    if (existingToken.revokedAt) {
      await RefreshToken.updateMany(
        {
          user: existingToken.user,
          revokedAt: null
        },
        {
          $set: { revokedAt: new Date() }
        }
      );

      res.clearCookie("refreshToken", clearRefreshCookieOptions);

      return res.status(401).json({
        success: false,
        message: "Refresh token reuse detected. Please log in again."
      });
    }

    if (existingToken.expiresAt <= new Date()) {
      res.clearCookie("refreshToken", clearRefreshCookieOptions);

      return res.status(401).json({
        success: false,
        message: "Refresh token expired. Please log in again."
      });
    }

    // Atomically revoke the old token.
    const revokedToken = await RefreshToken.findOneAndUpdate(
      {
        _id: existingToken._id,
        revokedAt: null,
        expiresAt: { $gt: new Date() }
      },
      {
        $set: { revokedAt: new Date() }
      },
      { new: true }
    );

    if (!revokedToken) {
      res.clearCookie("refreshToken", clearRefreshCookieOptions);

      return res.status(401).json({
        success: false,
        message: "Refresh token is no longer valid. Please log in again."
      });
    }

    // Generate replacement refresh token.
    const newRefreshToken = generateRefreshToken();
    const newRefreshTokenHash = hashRefreshToken(newRefreshToken);

    await RefreshToken.create({
      user: existingToken.user,
      tokenHash: newRefreshTokenHash,
      expiresAt: getRefreshTokenExpiry()
    });

    // Link old token to its replacement.
    await RefreshToken.updateOne(
      { _id: existingToken._id },
      {
        $set: {
          replacedByToken: newRefreshTokenHash
        }
      }
    );

    const accessToken = generateAccessToken(existingToken.user);

    res.cookie(
      "refreshToken",
      newRefreshToken,
      refreshCookieOptions
    );

    return res.status(200).json({
      success: true,
      message: "Access token refreshed successfully",
      token: accessToken
    });

  } catch (error) {
    console.error("Token refresh error:", error);

    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred"
    });
  }
};

// Logout user
const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (refreshToken) {
      await RefreshToken.updateOne(
        {
          tokenHash: hashRefreshToken(refreshToken),
          revokedAt: null
        },
        {
          $set: { revokedAt: new Date() }
        }
      );
    }

    res.clearCookie("refreshToken", clearRefreshCookieOptions);

    return res.status(200).json({
      success: true,
      message: "Logout successful"
    });

  } catch (error) {
    console.error("Logout error:", error);

    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred"
    });
  }
};

module.exports = {
  register,
  login,
  refresh,
  logout
};