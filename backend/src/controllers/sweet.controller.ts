import { Request, Response } from "express";
import Sweet from "../models/Sweet";
import { InventoryService } from "../services/inventory.service";
import { Op } from "sequelize";

export class SweetController {
  // Admin: create sweet
  static async createSweet(req: Request, res: Response) {
    try {
      const sweet = await Sweet.create(req.body);
      return res.status(201).json(sweet);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  // Authenticated: list all sweets
  static async getAllSweets(req: Request, res: Response) {
    const sweets = await Sweet.findAll();
    return res.status(200).json(sweets);
  }

  // Admin: update sweet
  static async updateSweet(req: Request, res: Response) {
    const sweet = await Sweet.findByPk(req.params.id);

    if (!sweet) {
      return res.status(404).json({ message: "Sweet not found" });
    }

    await sweet.update(req.body);
    return res.status(200).json(sweet);
  }

  // Admin: delete sweet
  static async deleteSweet(req: Request, res: Response) {
    const sweet = await Sweet.findByPk(req.params.id);

    if (!sweet) {
      return res.status(404).json({ message: "Sweet not found" });
    }

    await sweet.destroy();
    return res.status(204).send();
  }

  // User: purchase sweet
  static async purchaseSweet(req: Request, res: Response) {
    try {
      const sweet = await InventoryService.purchaseSweet(
        Number(req.params.id),
        Number(req.body.amount)
      );

      return res.status(200).json(sweet);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  // Admin: restock sweet
  static async restockSweet(req: Request, res: Response) {
    try {
      const sweet = await InventoryService.restockSweet(
        Number(req.params.id),
        Number(req.body.amount)
      );

      return res.status(200).json(sweet);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
  static async searchSweets(req: Request, res: Response) {
    const { name, category, minPrice, maxPrice } = req.query;

    const where: any = {};

    if (name) {
      where.name = { [Op.iLike]: `%${name}%` };
    }

    if (category) {
      where.category = category;
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = Number(minPrice);
      if (maxPrice) where.price[Op.lte] = Number(maxPrice);
    }

    const sweets = await Sweet.findAll({ where });
    return res.status(200).json(sweets);
  }
}
