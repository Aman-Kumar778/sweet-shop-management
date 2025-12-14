import User from "../models/User";
import bcrypt from "bcryptjs";

interface RegisterInput {
  username: string;
  email: string;
  password: string;
}

export class AuthService {
  static async register(input: RegisterInput) {
    const existingUser = await User.findOne({
      where: { email: input.email },
    });

    if (existingUser) {
      throw new Error("Email already in use");
    }

    const user = await User.create({
      username: input.username,
      email: input.email,
      password: input.password,
    });

    return user;
  }

  static async login(email: string, password: string) {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new Error("Invalid credentials");
    }

    return user;
  }
}
