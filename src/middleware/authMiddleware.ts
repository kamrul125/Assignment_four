import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import prisma from "../prisma/client";
import dotenv from "dotenv";

dotenv.config(); // 👈 এটি নিশ্চিত করুন, নাহলে env থেকে secret পাবে না

interface JwtPayload {
  id: number;
}

export const protect = async (
  req: Request & { user?: any },
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token found" });
    }

    const token = authHeader.split(" ")[1];

    // চেক করার জন্য কনসোল লগ (পরে ডিলিট করে দেবেন)
    const secret = process.env.JWT_SECRET as string;
    if (!secret) {
        console.error("Error: JWT_SECRET is not defined in .env file");
    }

    const decoded = jwt.verify(token, secret) as JwtPayload;

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, email: true },
    });

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error: any) {
    // 👈 এখানে কনসোল লগ দিলে আপনি টার্মিনালে আসল এররটা দেখতে পাবেন
    console.log("JWT Verification Error:", error.message);
    
    return res.status(401).json({ 
        message: "Not authorized",
        error: error.message // সাময়িকভাবে এটি দিলে পোস্টম্যান-এ এরর ডিটেইলস দেখতে পাবেন
    });
  }
};