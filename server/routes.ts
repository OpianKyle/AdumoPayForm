import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { customerInfoSchema } from "@shared/schema";
import jwt from "jsonwebtoken";
import { randomUUID } from "crypto";

const ADUMO_MERCHANT_ID = process.env.ADUMO_MERCHANT_ID;
const ADUMO_APPLICATION_ID = process.env.ADUMO_APPLICATION_ID;
const ADUMO_JWT_SECRET = process.env.ADUMO_JWT_SECRET;
const ADUMO_STAGING_URL = "https://staging-apiv3.adumoonline.com/product/payment/v1/initialisevirtual";

function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function validateEnvironment() {
  if (!ADUMO_MERCHANT_ID || !ADUMO_APPLICATION_ID || !ADUMO_JWT_SECRET) {
    throw new Error("Missing required Adumo Online environment variables. Please configure ADUMO_MERCHANT_ID, ADUMO_APPLICATION_ID, and ADUMO_JWT_SECRET.");
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/products", async (_req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.post("/api/initialize-payment", async (req, res) => {
    try {
      validateEnvironment();
      
      const validatedData = customerInfoSchema.parse(req.body);
      
      const product = await storage.getProduct(validatedData.productId);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      const subscription = await storage.createSubscription({
        productId: validatedData.productId,
        frequency: validatedData.frequency,
        collectionDay: validatedData.collectionDay,
        startDate: validatedData.startDate,
        endDate: validatedData.endDate || "",
        customerName: validatedData.customerName,
        email: validatedData.email,
        contactNumber: validatedData.contactNumber,
        mobileNumber: validatedData.mobileNumber,
        accountNumber: validatedData.accountNumber || `ACC_${Date.now()}`,
        amount: product.price,
      });

      const amount = parseFloat(product.price).toFixed(2);
      const puid = randomUUID();
      
      const jwtPayload = {
        iss: "FinPay",
        cuid: ADUMO_MERCHANT_ID,
        auid: ADUMO_APPLICATION_ID,
        amount: amount,
        mref: subscription.merchantReference,
        jti: Buffer.from(randomUUID()).toString("base64"),
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 600,
      };

      const token = jwt.sign(jwtPayload, ADUMO_JWT_SECRET, { algorithm: "HS256" });

      const successUrl = `${req.protocol}://${req.get("host")}/success?reference=${encodeURIComponent(subscription.merchantReference)}&amount=${encodeURIComponent(amount)}&product=${encodeURIComponent(product.name)}&email=${encodeURIComponent(validatedData.email)}`;
      const failureUrl = `${req.protocol}://${req.get("host")}/failure?reference=${encodeURIComponent(subscription.merchantReference)}`;

      const formHtml = `
        <form id="adumoPaymentForm" action="${escapeHtml(ADUMO_STAGING_URL)}" method="post">
          <input type="hidden" name="puid" value="${escapeHtml(puid)}">
          <input type="hidden" name="MerchantID" value="${escapeHtml(ADUMO_MERCHANT_ID!)}">
          <input type="hidden" name="ApplicationID" value="${escapeHtml(ADUMO_APPLICATION_ID!)}">
          <input type="hidden" name="MerchantReference" value="${escapeHtml(subscription.merchantReference)}">
          <input type="hidden" name="Amount" value="${escapeHtml(amount)}">
          <input type="hidden" name="Token" value="${escapeHtml(token)}">
          <input type="hidden" name="txtCurrencyCode" value="ZAR">
          <input type="hidden" name="RedirectSuccessfulURL" value="${escapeHtml(successUrl)}">
          <input type="hidden" name="RedirectFailedURL" value="${escapeHtml(failureUrl)}">
          
          <input type="hidden" name="Qty1" value="1">
          <input type="hidden" name="ItemRef1" value="${escapeHtml(product.id)}">
          <input type="hidden" name="ItemDescr1" value="${escapeHtml(product.name)}">
          <input type="hidden" name="ItemAmount1" value="${escapeHtml(amount)}">
          
          <input type="hidden" name="frequency" value="${escapeHtml(validatedData.frequency)}">
          <input type="hidden" name="collectionDay" value="${escapeHtml(validatedData.collectionDay)}">
          <input type="hidden" name="accountNumber" value="${escapeHtml(subscription.accountNumber)}">
          <input type="hidden" name="startDate" value="${escapeHtml(validatedData.startDate)}">
          ${validatedData.endDate ? `<input type="hidden" name="endDate" value="${escapeHtml(validatedData.endDate)}">` : ""}
          <input type="hidden" name="collectionValue" value="${escapeHtml(amount)}">
          <input type="hidden" name="contactNumber" value="${escapeHtml(validatedData.contactNumber)}">
          <input type="hidden" name="mobileNumber" value="${escapeHtml(validatedData.mobileNumber)}">
          <input type="hidden" name="emailAddress" value="${escapeHtml(validatedData.email)}">
          <input type="hidden" name="shouldSendSms" value="false">
          <input type="hidden" name="shouldSendEmail" value="true">
          
          <input type="hidden" name="Recipient" value="${escapeHtml(validatedData.customerName)}">
        </form>
      `;

      res.json({
        success: true,
        subscriptionId: subscription.id,
        merchantReference: subscription.merchantReference,
        formHtml: formHtml,
      });
    } catch (error: any) {
      console.error("Error initializing payment:", error);
      
      if (error.message?.includes("Missing required Adumo")) {
        return res.status(500).json({ 
          error: "Payment gateway is not properly configured. Please contact support." 
        });
      }
      
      if (error.name === "ZodError") {
        return res.status(400).json({ 
          error: "Invalid form data", 
          details: error.errors 
        });
      }
      
      res.status(500).json({ error: "Failed to initialize payment" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
