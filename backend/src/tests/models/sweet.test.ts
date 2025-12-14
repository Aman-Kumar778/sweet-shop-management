import sequelize from "../../config/database";
import Sweet from "../../models/Sweet";

describe("Sweet Model", () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterEach(async () => {
    await sequelize.truncate({ cascade: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("should create a sweet with valid attributes", async () => {
    const sweet = await Sweet.create({
      name: "Gulab Jamun",
      category: "Indian",
      price: 20,
      quantity: 50,
    });

    expect(sweet.id).toBeDefined();
    expect(sweet.name).toBe("Gulab Jamun");
    expect(sweet.price).toBe(20);
    expect(sweet.quantity).toBe(50);
  });

  it("should not allow duplicate sweet names", async () => {
    await Sweet.create({
      name: "Rasgulla",
      category: "Indian",
      price: 15,
      quantity: 40,
    });

    await expect(
      Sweet.create({
        name: "Rasgulla",
        category: "Indian",
        price: 15,
        quantity: 40,
      })
    ).rejects.toThrow();
  });

  it("should not allow negative price", async () => {
    await expect(
      Sweet.create({
        name: "Ladoo",
        category: "Indian",
        price: -10,
        quantity: 30,
      })
    ).rejects.toThrow();
  });

  it("should not allow negative quantity", async () => {
    await expect(
      Sweet.create({
        name: "Barfi",
        category: "Indian",
        price: 25,
        quantity: -5,
      })
    ).rejects.toThrow();
  });
});
