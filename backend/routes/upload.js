const express = require('express');
const router = express.Router();
const { upload } = require('../config/cloudinary');
const auth = require('../middleware/auth');
const User = require('../models/User');
const Post = require('../models/Post');

// Profile Picture Upload
router.put('/profile', auth, upload.single('profilePic'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
        
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { profilePic: req.file.path },
            { new: true }
        ).select('-password');
        
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: 'Upload failed' });
    }
});

// Post with Image/Audio Upload
router.post('/post', auth, upload.fields([{ name: 'image', maxCount: 1 }, { name: 'audio', maxCount: 1 }]), async (req, res) => {
    try {
        const imageUrl = req.files?.image ? req.files.image[0].path : '';
        const audioUrl = req.files?.audio ? req.files.audio[0].path : '';
        
        const post = new Post({
            user: req.user.id,
            content: req.body.content || '',
            image: imageUrl,
            audio: audioUrl
        });
        
        await post.save();
        await post.populate('user', 'username profilePic');
        res.status(201).json(post);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Upload failed', error: err.message });
    }
});

module.exports = router;