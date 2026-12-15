const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Create Post
router.post('/', auth, async (req, res) => {
    try {
        const post = new Post({ user: req.user.id, content: req.body.content });
        await post.save();
        res.status(201).json(post);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get All Posts (Feed)
// 1. Explore route 
router.get('/', async (req, res) => {
    try {
        const posts = await Post.find()
            .populate('user', 'username profilePic')
            .populate('comments.user', 'username profilePic')
            .sort({ createdAt: -1 });
        res.json(posts);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// 2. Feed route 
router.get('/feed', auth, async (req, res) => {
    try {
        const currentUser = await User.findById(req.user.id);
        const followingIds = [...currentUser.following, req.user.id];

        const posts = await Post.find({ user: { $in: followingIds } })
            .populate('user', 'username profilePic')
            .populate('comments.user', 'username profilePic')
            .sort({ createdAt: -1 });

        res.json(posts);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Like/Unlike Post
router.put('/:id/like', auth, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ message: 'Post not found' });

        const index = post.likes.indexOf(req.user.id);
        if (index === -1) {
            post.likes.push(req.user.id);
        } else {
            post.likes.splice(index, 1);
        }
        await post.save();
        res.json(post);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Comment on Post
router.post('/:id/comment', auth, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ message: 'Post not found' });

        post.comments.push({ user: req.user.id, text: req.body.text });
        await post.save();
        res.json(post);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete Post
router.delete('/:id', auth, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ message: 'Post not found' });

        // Only owner can delete
        if (post.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await post.deleteOne();
        res.json({ message: 'Post deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;