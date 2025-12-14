import sequelize from "../../config/database";
import User from "../../models/User";

describe("User Model", () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  test("should create a user with valid attributes", async () => {
    const userData = {
      username: "testuser",
      email: "test@example.com",
      password: "password123",
      role: "user",
    };

    const user = await User.create(userData);

    expect(user.id).toBeDefined();
    expect(user.username).toBe(userData.username);
    expect(user.email).toBe(userData.email);
    expect(user.role).toBe(userData.role);
    expect(user.password).not.toBe(userData.password); // Should be hashed
  });

  test("should not create user with duplicate email", async () => {
    const userData = {
      username: "testuser2",
      email: "test@example.com", // Same email
      password: "password123",
      role: "user",
    };

    await expect(User.create(userData)).rejects.toThrow();
  });

  test("should validate email format", async () => {
    const userData = {
      username: "testuser3",
      email: "invalid-email",
      password: "password123",
      role: "user",
    };

    await expect(User.create(userData)).rejects.toThrow();
  });
});
