import { type Product, type InsertProduct, type Subscription, type InsertSubscription } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createSubscription(subscription: InsertSubscription): Promise<Subscription>;
  getSubscription(id: string): Promise<Subscription | undefined>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private subscriptions: Map<string, Subscription>;

  constructor() {
    this.products = new Map();
    this.subscriptions = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const defaultProducts: InsertProduct[] = [
      {
        name: "Essential Plan",
        description: "Perfect for individuals starting their financial journey with core features and basic support",
        price: "199.00",
        currency: "ZAR",
        features: [
          "Monthly financial reports",
          "Basic budgeting tools",
          "Email support",
          "Mobile app access",
          "Secure data encryption"
        ],
        recommended: "false",
        icon: "trending",
      },
      {
        name: "Professional Plan",
        description: "Designed for growing businesses with advanced analytics and priority support",
        price: "499.00",
        currency: "ZAR",
        features: [
          "Everything in Essential",
          "Advanced analytics dashboard",
          "Priority email & phone support",
          "Custom reporting",
          "API access",
          "Multi-user accounts"
        ],
        recommended: "true",
        icon: "shield",
      },
      {
        name: "Enterprise Plan",
        description: "Comprehensive solution for large organizations requiring premium features and dedicated support",
        price: "999.00",
        currency: "ZAR",
        features: [
          "Everything in Professional",
          "Dedicated account manager",
          "24/7 phone support",
          "Custom integrations",
          "Advanced security features",
          "Unlimited users",
          "SLA guarantee"
        ],
        recommended: "false",
        icon: "award",
      },
    ];

    defaultProducts.forEach((product) => {
      const id = randomUUID();
      this.products.set(id, { ...product, id });
    });
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createSubscription(insertSubscription: InsertSubscription): Promise<Subscription> {
    const id = randomUUID();
    const merchantReference = `SUB_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    
    const subscription: Subscription = {
      ...insertSubscription,
      id,
      merchantReference,
      status: "pending",
      createdAt: new Date(),
    };
    
    this.subscriptions.set(id, subscription);
    return subscription;
  }

  async getSubscription(id: string): Promise<Subscription | undefined> {
    return this.subscriptions.get(id);
  }
}

export const storage = new MemStorage();
