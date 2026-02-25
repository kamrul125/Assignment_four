import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// ১. কমেন্ট তৈরি করা (Create) - আপনার কোড
export const addComment = async (req: any, res: Response) => {
  const { text, postId } = req.body;

  try {
    if (!text || !postId) {
      return res.status(400).json({ error: "Text এবং postId দুটোই প্রয়োজন" });
    }

    const comment = await prisma.comment.create({
      data: {
        text: String(text),
        postId: parseInt(postId),
        userId: parseInt(req.user.id),
      },
    });

    res.status(201).json(comment);
  } catch (error: any) {
    console.error("Error Detail:", error.message);
    res.status(500).json({ 
        error: "Comment korte somossha hoyeche", 
        details: error.message 
    });
  }
};

// ২. কমেন্ট আপডেট করা (Update) - নতুন যুক্ত করা হয়েছে
export const updateComment = async (req: any, res: Response) => {
  const { id } = req.params; // কমেন্ট আইডি
  const { text } = req.body;

  try {
    const comment = await prisma.comment.findUnique({
      where: { id: Number(id) },
    });

    if (!comment) {
      return res.status(404).json({ error: "Comment pawa jayni" });
    }

    // চেক করা হচ্ছে এই কমেন্টটি কি এই ইউজারের?
    if (comment.userId !== req.user.id) {
      return res.status(403).json({ error: "Apni eicomment update korar permission rakhen na" });
    }

    const updatedComment = await prisma.comment.update({
      where: { id: Number(id) },
      data: { text },
    });

    res.json(updatedComment);
  } catch (error: any) {
    res.status(500).json({ error: "Comment update korte somossha hoyeche" });
  }
};

// ৩. কমেন্ট ডিলিট করা (Delete) - নতুন যুক্ত করা হয়েছে
export const deleteComment = async (req: any, res: Response) => {
  const { id } = req.params;

  try {
    const comment = await prisma.comment.findUnique({
      where: { id: Number(id) },
    });

    if (!comment) {
      return res.status(404).json({ error: "Comment pawa jayni" });
    }

    // শুধুমাত্র কমেন্টের মালিক ডিলিট করতে পারবে
    if (comment.userId !== req.user.id) {
      return res.status(403).json({ error: "Apni eicomment delete korar permission rakhen na" });
    }

    await prisma.comment.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Comment delete hoyeche" });
  } catch (error: any) {
    res.status(500).json({ error: "Comment delete korte somossha hoyeche" });
  }
};