import dashboardService from "../services/dashboard.service.js";
import ApiResponse from "../utils/ApiResponse.js";

class DashboardController {
  async getDashboard(req, res, next) {
    try {
      const data = await dashboardService.getDashboard(req.user._id);

      return res.status(200).json(
        new ApiResponse(
          200,
          "Dashboard fetched successfully",
          data
        )
      );
    } catch (error) {
      next(error);
    }
  }
}

export default new DashboardController();