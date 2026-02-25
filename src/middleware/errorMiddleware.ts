import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // যদি এরর স্ট্যাটাস কোড আগে থেকে সেট করা না থাকে, তবে ৫০০ (Internal Server Error) ধরা হবে
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  
  res.status(statusCode).json({
    message: err.message,
    // ডেভেলপমেন্ট মোডে থাকলে এরর স্ট্যাক দেখাবে, প্রোডাকশনে হাইড থাকবে
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

// ভুল রাউটের জন্য (Not Found)
export const notFound = (req: Request, res: Response, next: NextFunction) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};