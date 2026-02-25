import express from 'express';
import { addComment, updateComment, deleteComment } from '../controllers/commentController'; // নতুন ফাংশনগুলো ইমপোর্ট করা হলো
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

// ১. কমেন্ট তৈরি করা (লগইন করা ইউজার)
router.post('/', protect, addComment);

// ২. কমেন্ট আপডেট করা (লগইন করা ইউজার এবং কমেন্টটি নিজের হতে হবে)
router.put('/:id', protect, updateComment);

// ৩. কমেন্ট ডিলিট করা (লগইন করা ইউজার এবং কমেন্টটি নিজের হতে হবে)
router.delete('/:id', protect, deleteComment);

export default router;