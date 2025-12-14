import sequelize from "../../config/database";
import Sweet from "../../models/Sweet";
import { InventoryService } from "../../services/inventory.service";

describe("Inventory Service", () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterEach(async () => {
    await sequelize.truncate({ cascade: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it("should decrease quantity when a sweet is purchased", async () => {
    const sweet = await Sweet.create({
      name: "Kaju Katli",
      category: "Indian",
      price: 30,
      quantity: 10,
    });

    const updatedSweet = await InventoryService.purchaseSweet(sweet.id, 2);

    expect(updatedSweet.quantity).toBe(8);
  });

  it("should not allow purchase if quantity is insufficient", async () => {
    const sweet = await Sweet.create({
      name: "Peda",
      category: "Indian",
      price: 10,
      quantity: 1,
    });

    await expect(InventoryService.purchaseSweet(sweet.id, 2)).rejects.toThrow();
  });

  it("should increase quantity when sweet is restocked", async () => {
    const sweet = await Sweet.create({
      name: "Jalebi",
      category: "Indian",
      price: 5,
      quantity: 5,
    });

    const updatedSweet = await InventoryService.restockSweet(sweet.id, 10);

    expect(updatedSweet.quantity).toBe(15);
  });

  it("should not allow restock with invalid amount", async () => {
    const sweet = await Sweet.create({
      name: "Halwa",
      category: "Indian",
      price: 20,
      quantity: 5,
    });

    await expect(InventoryService.restockSweet(sweet.id, -5)).rejects.toThrow();
  });
});
