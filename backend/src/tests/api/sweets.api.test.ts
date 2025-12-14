import request from "supertest";
import sequelize from "../../config/database";
import app from "../../app";
import { generateToken } from "../../utils/jwt.util";

describe("Sweets API", () => {
  let adminToken: string;
  let userToken: string;

  beforeAll(async () => {
    await sequelize.sync({ force: true });

    adminToken = generateToken({ id: 1, role: "admin" });
    userToken = generateToken({ id: 2, role: "user" });
  });

  afterEach(async () => {
    await sequelize.truncate({ cascade: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("admin should create a sweet", async () => {
    const res = await request(app)
      .post("/api/sweets")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        name: "Rasgulla",
        category: "Indian",
        price: 15,
        quantity: 50,
      });

    expect(res.status).toBe(201);
    expect(res.body.name).toBe("Rasgulla");
  });

  it("user should not create a sweet", async () => {
    const res = await request(app)
      .post("/api/sweets")
      .set("Authorization", `Bearer ${userToken}`)
      .send({
        name: "Barfi",
        category: "Indian",
        price: 20,
        quantity: 30,
      });

    expect(res.status).toBe(403);
  });

  it("authenticated user should fetch sweets", async () => {
    await request(app)
      .post("/api/sweets")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        name: "Ladoo",
        category: "Indian",
        price: 10,
        quantity: 100,
      });

    const res = await request(app)
      .get("/api/sweets")
      .set("Authorization", `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });
});
