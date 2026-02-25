import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// ১. নতুন পোস্ট তৈরি (Create) - আপনার কোড
export const createPost = async (req: any, res: Response) => {
  const { title, content } = req.body;
  try {
    const post = await prisma.post.create({
      data: {
        title,
        content,
        authorId: req.user.id,
      },
    });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: "Post create korte somossha hoyeche" });
  }
};

// ২. সব পোস্ট দেখা (Read - All) - আপনার কোড
export const getPosts = async (req: Request, res: Response) => {
  const posts = await prisma.post.findMany({
    include: { 
      author: { select: { id: true, email: true } }, 
      comments: true 
    },
  });
  res.json(posts);
};

// ৩. পোস্ট আপডেট করা (Update) - নতুন যুক্ত করা হয়েছে
export const updatePost = async (req: any, res: Response) => {
  const { id } = req.params;
  const { title, content } = req.body;

  try {
    // প্রথমে চেক করি পোস্টটি আদৌ আছে কি না এবং এটি এই ইউজারের কি না
    const post = await prisma.post.findUnique({
      where: { id: Number(id) },
    });

    if (!post) {
      return res.status(404).json({ error: "Post pawa jayni" });
    }

    if (post.authorId !== req.user.id) {
      return res.status(403).json({ error: "Apni eipost update korar permission rakhen na" });
    }

    const updatedPost = await prisma.post.update({
      where: { id: Number(id) },
      data: { title, content },
    });

    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ error: "Update korte somossha hoyeche" });
  }
};

// ৪. পোস্ট ডিলিট করা (Delete) - সিকিউরিটি সহ আপডেট করা হয়েছে
export const deletePost = async (req: any, res: Response) => {
  const { id } = req.params;
  try {
    const post = await prisma.post.findUnique({
      where: { id: Number(id) },
    });

    if (!post) {
      return res.status(404).json({ error: "Post pawa jayni" });
    }

    // শুধুমাত্র পোস্টের মালিক ডিলিট করতে পারবে
    if (post.authorId !== req.user.id) {
      return res.status(403).json({ error: "Apni eipost delete korar permission rakhen na" });
    }

    await prisma.post.delete({ where: { id: Number(id) } });
    res.json({ message: "Post delete hoyeche" });
  } catch (error) {
    res.status(500).json({ error: "Delete korte somossha hoyeche" });
  }
};