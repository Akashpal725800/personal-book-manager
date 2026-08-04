import authService from "../services/auth.service.js";
import ApiResponse from "../utils/ApiResponse.js";

class AuthController {
  // Register
  async register(req, res, next) {
    try {
      const result = await authService.register(req.body);

      return res
        .status(201)
        .json(new ApiResponse(201, "User registered successfully", result));
    } catch (error) {
      next(error);
    }
  }

  // Login
  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      const result = await authService.login(email, password);

      return res
        .status(200)
        .json(new ApiResponse(200, "Login successful", result));
    } catch (error) {
      next(error);
    }
  }
  // Logout
async logout(req, res, next) {
  try {

    const result = await authService.logout();

    return res.status(200).json(
      new ApiResponse(
        200,
        result.message,
        null
      )
    );

  } catch (error) {
    next(error);
  }
}
}

export default new AuthController();