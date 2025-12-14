import request from "supertest";
import express from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { generateToken } from "../../utils/jwt.util";

const app = express();

app.get("/protected", authMiddleware, (req, res) => {
  res.status(200).json({ message: "Access granted" });
});

describe("Auth Middleware", () => {
  it("should allow access with valid token", async () => {
    const token = generateToken({ id: 1, role: "user" });

    const response = await request(app)
      .get("/protected")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Access granted");
  });

  it("should reject request without token", async () => {
    const response = await request(app).get("/protected");

    expect(response.status).toBe(401);
  });

  it("should reject request with invalid token", async () => {
    const response = await request(app)
      .get("/protected")
      .set("Authorization", "Bearer invalid.token");

    expect(response.status).toBe(401);
  });
});
