import { db } from "./db";
import {
  products,
  orders,
  orderItems,
  type Product,
  type InsertProduct,
  type InsertOrder,
  type InsertOrderItem,
  type CreateOrderRequest,
  type Order
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  createOrder(order: CreateOrderRequest): Promise<Order>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(): Promise<Product[]> {
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  async createOrder(request: CreateOrderRequest): Promise<Order> {
    // Calculate total and verify products exist
    let total = 0;
    const itemsToInsert: { productId: number; quantity: number; price: number }[] = [];

    for (const item of request.items) {
      const product = await this.getProduct(item.productId);
      if (!product) {
        throw new Error(`Product ${item.productId} not found`);
      }
      total += product.price * item.quantity;
      itemsToInsert.push({
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
      });
    }

    // Transaction for order creation
    return await db.transaction(async (tx) => {
      const [newOrder] = await tx.insert(orders).values({
        total,
        status: 'pending'
      }).returning();

      if (itemsToInsert.length > 0) {
        await tx.insert(orderItems).values(
          itemsToInsert.map(item => ({
            orderId: newOrder.id,
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          }))
        );
      }

      return newOrder;
    });
  }
}

export const storage = new DatabaseStorage();
