import Sweet from "../models/Sweet";

export class InventoryService {
  static async purchaseSweet(sweetId: number, amount: number) {
    if (amount <= 0) {
      throw new Error("Invalid purchase amount");
    }

    const sweet = await Sweet.findByPk(sweetId);

    if (!sweet) {
      throw new Error("Sweet not found");
    }

    if (sweet.quantity < amount) {
      throw new Error("Insufficient stock");
    }

    sweet.quantity -= amount;
    await sweet.save();

    return sweet;
  }

  static async restockSweet(sweetId: number, amount: number) {
    if (amount <= 0) {
      throw new Error("Invalid restock amount");
    }

    const sweet = await Sweet.findByPk(sweetId);

    if (!sweet) {
      throw new Error("Sweet not found");
    }

    sweet.quantity += amount;
    await sweet.save();

    return sweet;
  }
}
