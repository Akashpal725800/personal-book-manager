import API from "@/lib/axios";

class AuthService {
  // Register User
  async register(userData) {
    const response = await API.post("/auth/register", userData);
    return response.data;
  }

  // Login User
  async login(userData) {
    const response = await API.post("/auth/login", userData);
    return response.data;
  }

  // Logout User
  async logout() {
    const response = await API.post("/auth/logout");
    return response.data;
  }
}

const authService = new AuthService();

export default authService;