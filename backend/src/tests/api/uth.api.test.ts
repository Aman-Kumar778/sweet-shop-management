import request from "supertest";
import sequelize from "../../config/database";
import app from "../../app";

describe("Auth API", () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterEach(async () => {
    await sequelize.truncate({ cascade: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe("POST /api/auth/register", () => {
    it("should register a new user", async () => {
      const response = await request(app).post("/api/auth/register").send({
        username: "apiuser",
        email: "apiuser@example.com",
        password: "password123",
      });

      expect(response.status).toBe(201);
      expect(response.body.email).toBe("apiuser@example.com");
    });

    it("should not allow duplicate email", async () => {
      await request(app).post("/api/auth/register").send({
        username: "user1",
        email: "dup@example.com",
        password: "password123",
      });

      const response = await request(app).post("/api/auth/register").send({
        username: "user2",
        email: "dup@example.com",
        password: "password123",
      });

      expect(response.status).toBe(400);
    });
  });

  describe("POST /api/auth/login", () => {
    it("should login with valid credentials and return token", async () => {
      await request(app).post("/api/auth/register").send({
        username: "loginuser",
        email: "login@example.com",
        password: "password123",
      });

      const response = await request(app).post("/api/auth/login").send({
        email: "login@example.com",
        password: "password123",
      });

      expect(response.status).toBe(200);
      expect(response.body.token).toBeDefined();
    });

    it("should reject invalid credentials", async () => {
      const response = await request(app).post("/api/auth/login").send({
        email: "notfound@example.com",
        password: "password123",
      });

      expect(response.status).toBe(401);
    });
  });
});
