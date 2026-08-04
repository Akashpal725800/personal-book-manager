import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import generateToken from "../utils/generateToken.js";

class AuthService {
  // Register User
  async register(userData) {
    const { name, email, password } = userData;

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new ApiError(400, "User already exists");
    }

    // Create new user
    const user = await User.create({
      name,
      email,
      password,
    });


    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    };
  }

  // Login User
  async login(email, password) {
    // Include password because select:false
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      throw new ApiError(401, "Invalid email or password");
    }

    // Compare password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      throw new ApiError(401, "Invalid email or password");
    }

    // Generate JWT
    const token = generateToken(user._id);

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    };
  }

  // Logout User
async logout() {
  return {
    message: "Logout successful"
  };
}
}

export default new AuthService();