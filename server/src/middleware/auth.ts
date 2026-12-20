import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { hasValidGate } from "./adminGate.js";

const JWT_SECRET = process.env.JWT_SECRET || "topaz-dev-secret-change-me";

export interface AuthRequest extends Request {
  admin?: { id: number; email: string; name: string };
}

export function signToken(payload: { id: number; email: string; name: string }) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  // Every admin API also needs the private access cookie.
  if (!hasValidGate(req)) return res.status(404).json({ error: "Not found" });
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  try {
    const token = header.slice(7);
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.admin = { id: decoded.id, email: decoded.email, name: decoded.name };
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}
