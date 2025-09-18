import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, useCouponSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all users
  app.get("/api/users", async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ message: "Kunde inte hämta användare" });
    }
  });

  // Search users
  app.get("/api/users/search", async (req, res) => {
    try {
      const { q } = req.query;
      const query = typeof q === "string" ? q : "";
      const users = await storage.searchUsers(query);
      res.json(users);
    } catch (error) {
      res.status(500).json({ message: "Kunde inte söka användare" });
    }
  });

  // Create new user
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.status(201).json(user);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Ogiltiga användardata" });
      } else {
        res.status(500).json({ message: "Kunde inte skapa användare" });
      }
    }
  });

  // Use coupon
  app.post("/api/coupons/use", async (req, res) => {
    try {
      const { id, type } = useCouponSchema.parse(req.body);
      
      const user = await storage.getUser(id);
      if (!user) {
        return res.status(404).json({ message: "Användare hittades inte" });
      }

      if (user[type] <= 0) {
        return res.status(400).json({ message: `Inga ${type === 'lunch' ? 'lunch' : 'kaffe'}kuponger kvar` });
      }

      const updatedUser = await storage.updateUser(id, {
        [type]: user[type] - 1
      });

      res.json(updatedUser);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Ogiltiga kupongdata" });
      } else {
        res.status(500).json({ message: "Kunde inte använda kupong" });
      }
    }
  });

  // Get statistics
  app.get("/api/stats", async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      const totalUsers = users.length;
      const totalCoupons = users.reduce((sum, user) => sum + user.lunch + user.coffee, 0);
      
      res.json({
        totalUsers,
        totalCoupons
      });
    } catch (error) {
      res.status(500).json({ message: "Kunde inte hämta statistik" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
