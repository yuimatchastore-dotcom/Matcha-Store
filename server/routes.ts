import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.products.list.path, async (req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  });

  app.post(api.orders.create.path, async (req, res) => {
    try {
      const input = api.orders.create.input.parse(req.body);
      const order = await storage.createOrder(input);
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      if (err instanceof Error && err.message.includes("not found")) {
        return res.status(400).json({ message: err.message });
      }
      throw err;
    }
  });

  // Seed data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    await storage.createProduct({
      name: "ماتشا يابانية",
      description: "ماتشا عالية الجودة، مستوردة مباشرة من مزارع اليابان التقليدية. مثالية للاحتفالات والمناسبات الخاصة.",
      price: 120,
      imageUrl: "https://images.unsplash.com/photo-1515814472071-4d632dbc5d4a?auto=format&fit=crop&q=80&w=800",
    });
    await storage.createProduct({
      name: "ماتشا أخضر",
      description: "ماتشا ممتازة لتحضير الشاي اليومي واللاتيه. نكهة غنية ولون زاهي.",
      price: 100,
      imageUrl: "https://images.unsplash.com/photo-1582793988951-9aed5509eb97?auto=format&fit=crop&q=80&w=800",
    });
    await storage.createProduct({
      name: "أدوات تحضير الماتشا",
      description: "طقم كامل لتحضير الماتشا يتضمن مخفقة (تشانسن)، ملعقة (تشاشاكو)، ووعاء.",
      price: 150,
      imageUrl: "https://images.unsplash.com/photo-1536256263959-4302726f42c1?auto=format&fit=crop&q=80&w=800",
    });
  }
}
