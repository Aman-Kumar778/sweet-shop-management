import sequelize from "../../config/database";
import User from "../../models/User";
import { AuthService } from "../../services/auth.service";

describe("Auth Service", () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterEach(async () => {
    await sequelize.truncate({ cascade: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("should register a new user", async () => {
    const user = await AuthService.register({
      username: "testuser",
      email: "test@example.com",
      password: "password123",
    });

    expect(user.id).toBeDefined();
    expect(user.email).toBe("test@example.com");
  });

  it("should not allow duplicate email during registration", async () => {
    await AuthService.register({
      username: "user1",
      email: "dup@example.com",
      password: "password123",
    });

    await expect(
      AuthService.register({
        username: "user2",
        email: "dup@example.com",
        password: "password123",
      })
    ).rejects.toThrow();
  });

  it("should login with correct credentials", async () => {
    await AuthService.register({
      username: "loginuser",
      email: "login@example.com",
      password: "password123",
    });

    const user = await AuthService.login("login@example.com", "password123");

    expect(user.email).toBe("login@example.com");
  });

  it("should reject login with wrong password", async () => {
    await AuthService.register({
      username: "badlogin",
      email: "badlogin@example.com",
      password: "password123",
    });

    await expect(
      AuthService.login("badlogin@example.com", "wrongpassword")
    ).rejects.toThrow();
  });
});
