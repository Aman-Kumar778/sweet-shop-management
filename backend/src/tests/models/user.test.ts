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
      // Don't include role - let it use default
    };

    const user = await User.create(userData);

    expect(user.id).toBeDefined();
    expect(user.username).toBe(userData.username);
    expect(user.email).toBe(userData.email);
    expect(user.role).toBe("user"); // Should default to 'user'
    expect(user.password).not.toBe(userData.password); // Should be hashed
  });

  test("should not create user with duplicate email", async () => {
    // First create a user
    await User.create({
      username: "uniqueuser",
      email: "duplicate@example.com",
      password: "password123",
    });

    // Try to create another user with same email
    const userData = {
      username: "testuser2",
      email: "duplicate@example.com", // Same email
      password: "password123",
    };

    await expect(User.create(userData)).rejects.toThrow();
  });

  test("should validate email format", async () => {
    const userData = {
      username: "testuser3",
      email: "invalid-email",
      password: "password123",
    };

    await expect(User.create(userData)).rejects.toThrow();
  });

  test("should create admin user when specified", async () => {
    const adminData = {
      username: "adminuser",
      email: "admin@example.com",
      password: "admin123",
      role: "admin" as const, // Use 'as const' for literal type
    };

    const admin = await User.create(adminData);
    expect(admin.role).toBe("admin");
  });
});
