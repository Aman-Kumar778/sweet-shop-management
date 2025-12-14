import request from "supertest";
import express from "express";
import { adminMiddleware } from "../../middleware/admin.middleware";
import { authMiddleware } from "../../middleware/auth.middleware";
import { generateToken } from "../../utils/jwt.util";

const app = express();

app.get("/admin-only", authMiddleware, adminMiddleware, (req, res) => {
  res.status(200).json({ message: "Admin access granted" });
});

describe("Admin Middleware", () => {
  it("should allow access for admin user", async () => {
    const token = generateToken({ id: 1, role: "admin" });

    const response = await request(app)
      .get("/admin-only")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Admin access granted");
  });

  it("should reject access for non-admin user", async () => {
    const token = generateToken({ id: 2, role: "user" });

    const response = await request(app)
      .get("/admin-only")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(403);
  });
});
