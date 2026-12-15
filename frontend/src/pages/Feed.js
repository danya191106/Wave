import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import { useLanguage } from '../context/LanguageContext';
import { FaImage, FaMusic } from 'react-icons/fa';
import BottomNav from '../components/BottomNav';

function Feed() {
  const { t } = useLanguage();
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [audio, setAudio] = useState(null);
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchPosts();
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/posts/feed', {
  headers: { Authorization: `Bearer ${token}` }
});
      setPosts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!content.trim() && !image && !audio) return;

    const formData = new FormData();
    formData.append('content', content);
    if (image) formData.append('image', image);
    if (audio) formData.append('audio', audio);

    try {
      await axios.post('http://localhost:5001/api/upload/post', formData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      setContent('');
      setImage(null);
      setAudio(null);
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="feed-container">
        <div className="post-card mb-4">
          <form onSubmit={handleCreatePost}>
            <textarea 
              className="form-control mb-2" 
              rows="2" 
              placeholder={t.shareMind}
              value={content}
              onChange={(e) => setContent(e.target.value)}  style={{ color: 'var(--text-color)', background: 'var(--input-bg)' }}
            ></textarea>
            
            <div className="d-flex align-items-center gap-3 mb-3">
              <label className="btn btn-sm btn-outline-primary d-flex align-items-center gap-1" style={{ cursor: 'pointer' }}>
                <FaImage /> Image
                <input type="file" accept="image/*" className="d-none" onChange={(e) => setImage(e.target.files[0])} />
              </label>
              <label className="btn btn-sm btn-outline-primary d-flex align-items-center gap-1" style={{ cursor: 'pointer' }}>
                <FaMusic /> Audio
                <input type="file" accept="audio/*" className="d-none" onChange={(e) => setAudio(e.target.files[0])} />
              </label>
              {image && <small className="text-success">Image selected</small>}
              {audio && <small className="text-success">Audio selected</small>}
            </div>

            <div className="d-flex justify-content-between align-items-center">
              <small style={{ color: 'var(--text-color)', opacity: 0.7 }}>{t.postingAs} @{user?.username}</small>
              <button type="submit" className="btn btn-primary btn-sm px-4">{t.post}</button>
            </div>
          </form>
        </div>

        {posts.map(post => (
          <PostCard key={post._id} post={post} onUpdate={(updated) => setPosts(posts.map(p => p._id === updated._id ? updated : p))} />
        ))}
      </div>
      <BottomNav /> 
    </div>
  );
}

export default Feed;