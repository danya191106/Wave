import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaComment, FaTrash } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

function PostCard({ post, onUpdate }) {
  const { t } = useLanguage();
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');
  const [commentText, setCommentText] = useState('');

  const isLiked = post.likes.includes(user?.id);

  const handleLike = async () => {
    try {
      const res = await axios.put(`http://localhost:5001/api/posts/${post._id}/like`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onUpdate(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      const res = await axios.post(`http://localhost:5001/api/posts/${post._id}/comment`, 
        { text: commentText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCommentText('');
      onUpdate(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      await axios.delete(`http://localhost:5001/api/posts/${post._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      window.location.reload();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="post-card">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center">
          {post.user?.profilePic ? (
            <img src={post.user.profilePic} alt="" className="rounded-circle me-2" style={{ width: '40px', height: '40px', objectFit: 'cover' }} />
          ) : (
            <div className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center me-2" style={{ width: '40px', height: '40px', fontWeight: 'bold' }}>
              {post.user?.username?.charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <Link to={`/profile/${post.user?._id}`} className="text-decoration-none" style={{ color: 'var(--text-color)' }}>
              <h6 className="mb-0 fw-bold">{post.user?.username}</h6>
            </Link>
            <small style={{ color: '#94a3b8' }}>{new Date(post.createdAt).toLocaleString()}</small>
          </div>
        </div>
        {user?.id === post.user?._id && (
          <button className="btn btn-sm btn-link text-danger" onClick={handleDelete}>
            <FaTrash />
          </button>
        )}
      </div>

      {post.content && <p className="mb-3" style={{ fontSize: '1.05rem' }}>{post.content}</p>}

      {post.image && (
        <img src={post.image} alt="Post" className="img-fluid rounded mb-3" style={{ maxHeight: '400px', width: '100%', objectFit: 'cover' }} />
      )}

      {post.audio && (
        <audio controls className="w-100 mb-3">
          <source src={post.audio} type="audio/mpeg" />
        </audio>
      )}

      <div className="d-flex align-items-center gap-4 mb-3">
        <button className="btn btn-sm btn-light d-flex align-items-center gap-2" onClick={handleLike} style={{ background: 'transparent', border: 'none', color: 'var(--text-color)' }}>
          {isLiked ? <FaHeart color="#ef4444" /> : <FaRegHeart />}
          <span>{post.likes.length}</span>
        </button>
        <div className="d-flex align-items-center gap-2 text-muted">
          <FaComment /> <span>{post.comments.length} {t.comments}</span>
        </div>
      </div>

      {post.comments.length > 0 && (
        <div className="mb-3 p-2 rounded" style={{ background: 'var(--bg-color)' }}>
          {post.comments.map((c, idx) => (
            <div key={idx} className="mb-1" style={{ fontSize: '0.9rem' }}>
              <strong>{c.user?.username}:</strong> {c.text}
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleComment} className="d-flex gap-2">
        <input 
          type="text" 
          className="form-control form-control-sm" 
          placeholder={t.commentPlaceholder}
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
        />
        <button type="submit" className="btn btn-sm btn-primary">{t.reply}</button>
      </form>
    </div>
  );
}

export default PostCard;