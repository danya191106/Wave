import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import { useLanguage } from '../context/LanguageContext';
import BottomNav from '../components/BottomNav';

function Explore() {
  const { t } = useLanguage();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchAllPosts();
  }, []);

  const fetchAllPosts = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/posts');
      setPosts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="feed-container">
        <h4 className="fw-bold mb-4">Explore</h4>
        {posts.map(post => (
          <PostCard key={post._id} post={post} onUpdate={(updated) => setPosts(posts.map(p => p._id === updated._id ? updated : p))} />
        ))}
      </div>
      <BottomNav />
    </div>
  );
}

export default Explore;