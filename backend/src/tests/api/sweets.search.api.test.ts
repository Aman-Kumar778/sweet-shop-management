import request from "supertest";
import sequelize from "../../config/database";
import app from "../../app";
import { generateToken } from "../../utils/jwt.util";

describe("Sweets Search API", () => {
  const token = generateToken({ id: 1, role: "user" });

  beforeAll(async () => {
    await sequelize.sync({ force: true });

    await request(app)
      .post("/api/sweets")
      .set("Authorization", `Bearer ${generateToken({ id: 2, role: "admin" })}`)
      .send({
        name: "Gulab Jamun",
        category: "Indian",
        price: 20,
        quantity: 50,
      });

    await request(app)
      .post("/api/sweets")
      .set("Authorization", `Bearer ${generateToken({ id: 2, role: "admin" })}`)
      .send({
        name: "Brownie",
        category: "Dessert",
        price: 60,
        quantity: 20,
      });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("should filter sweets by category", async () => {
    const res = await request(app)
      .get("/api/sweets/search?category=Indian")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].name).toBe("Gulab Jamun");
  });

  it("should filter sweets by price range", async () => {
    const res = await request(app)
      .get("/api/sweets/search?minPrice=10&maxPrice=30")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
  });
});
