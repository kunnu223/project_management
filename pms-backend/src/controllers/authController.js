const User = require("../models/Users");
const generateToken = require("../utils/generateToken");
const { successResponse, errorResponse } = require("../utils/response");

// Register
const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) return errorResponse(res, 400, "User already exists");

    const user = await User.create({ name, email, password, role });

    return successResponse(res, "Registered successfully!", 201, {
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role, user.name),
    });
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

// Login
const loginUser = async (req, res) => {
  const { email, password } = req.body;
console.log('✌️req.body --->', req.body);

  try {
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      return successResponse(res, "Logged in successfully!", 200, {
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role, user.name),
      });
    } else {
      return errorResponse(res, 401, "Invalid email or password");
    }
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

module.exports = { registerUser, loginUser };
