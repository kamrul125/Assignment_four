import express from 'express';
import { createPost, getPosts, deletePost, updatePost } from '../controllers/postController'; // updatePost যোগ করা হয়েছে
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

// ১. পোস্ট তৈরি করা (টোকেন লাগবে)
router.post('/', protect, createPost); 

// ২. সব পোস্ট দেখা (টোকেন ছাড়া সবাই দেখতে পারবে)
router.get('/', getPosts);

// ৩. পোস্ট আপডেট করা (টোকেন লাগবে এবং পোস্টটি নিজের হতে হবে)
router.put('/:id', protect, updatePost); // PUT মেথড ব্যবহার করা হয়েছে

// ৪. পোস্ট ডিলিট করা (টোকেন লাগবে এবং পোস্টটি নিজের হতে হবে)
router.delete('/:id', protect, deletePost);


export default router;