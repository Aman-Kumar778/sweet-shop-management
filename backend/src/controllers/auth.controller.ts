import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { generateToken } from "../utils/jwt.util";

export class AuthController {
  /**
   * Register a new user
   */
  static async register(req: Request, res: Response) {
    try {
      const { username, email, password } = req.body;

      const user = await AuthService.register({
        username,
        email,
        password,
      });

      return res.status(201).json({
        id: user.id,
        email: user.email,
        role: user.role,
      });
    } catch (error: any) {
      return res.status(400).json({
        message: error.message || "Registration failed",
      });
    }
  }

  /**
   * Login user
   */
  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const user = await AuthService.login(email, password);

      const token = generateToken({
        id: user.id,
        role: user.role,
      });

      return res.status(200).json({ token });
    } catch (error) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }
  }
}
