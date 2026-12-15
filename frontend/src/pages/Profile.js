import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import { useLanguage } from '../context/LanguageContext';
import { FaCamera } from 'react-icons/fa';
import BottomNav from '../components/BottomNav';

function Profile() {
  const { id } = useParams();
  const { t } = useLanguage();
  const [posts, setPosts] = useState([]);
  const [profile, setProfile] = useState(null);
  const [profilePic, setProfilePic] = useState('');
  const [isFollowing, setIsFollowing] = useState(false);
  const loggedUser = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  const profileId = id || loggedUser?.id;
  const isMyProfile = profileId === loggedUser?.id;

  useEffect(() => {
    fetchProfile();
    fetchUserPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileId]);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`http://localhost:5001/api/users/${profileId}`);
      setProfile(res.data);
      setProfilePic(res.data.profilePic || '');
      setIsFollowing(res.data.followers?.some(f => f._id === loggedUser?.id));
    } catch (err) {
      console.log(err);
    }
  };

  const fetchUserPosts = async () => {
    try {
      const res = await axios.get('http://localhost:5001/api/posts');
      const userPosts = res.data.filter(p => p.user?._id === profileId);
      setPosts(userPosts);
    } catch (err) {
      console.log(err);
    }
  };

  const handleProfilePicUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('profilePic', file);

    try {
      const res = await axios.put('http://localhost:5001/api/upload/profile', formData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });
      setProfilePic(res.data.profilePic);
      const updatedUser = { ...loggedUser, profilePic: res.data.profilePic };
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      console.log(err);
    }
  };

  const handleFollow = async () => {
  try {
    await axios.put(`http://localhost:5001/api/users/${profileId}/follow`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setIsFollowing(!isFollowing);
    fetchProfile();
  } catch (err) {
    console.log(err);
  }
};

  return (
    <div>
      <Navbar />
      <div className="feed-container">
        <div className="post-card mb-4">
          <div className="d-flex align-items-center gap-3">
            <div className="position-relative">
              {profilePic ? (
                <img src={profilePic} alt="Profile" className="rounded-circle" style={{ width: '70px', height: '70px', objectFit: 'cover' }} />
              ) : (
                <div className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center" style={{ width: '70px', height: '70px', fontSize: '2rem', fontWeight: 'bold' }}>
                  {profile?.username?.charAt(0).toUpperCase()}
                </div>
              )}
              {isMyProfile && (
                <>
                  <label htmlFor="profilePicUpload" className="position-absolute bottom-0 end-0 bg-primary text-white rounded-circle d-flex justify-content-center align-items-center" style={{ width: '24px', height: '24px', cursor: 'pointer' }}>
                    <FaCamera size={12} />
                  </label>
                  <input id="profilePicUpload" type="file" accept="image/*" className="d-none" onChange={handleProfilePicUpload} />
                </>
              )}
            </div>
            <div className="flex-grow-1">
              <h4 className="mb-1 fw-bold">{profile?.username}</h4>
              <p className="text-muted mb-0">@{profile?.username?.toLowerCase()}</p>
            </div>
            {!isMyProfile && (
              <button 
                className={`btn ${isFollowing ? 'btn-outline-secondary' : 'btn-primary'}`}
                onClick={handleFollow}
              >
                {isFollowing ? 'Unfollow' : 'Follow'}
              </button>
            )}
          </div>
          <hr style={{ borderColor: 'var(--border-color)' }} />
          <div className="d-flex gap-4">
            <div><strong>{profile?.followers?.length || 0}</strong> {t.followers}</div>
            <div><strong>{profile?.following?.length || 0}</strong> {t.following}</div>
            <div><strong>{posts.length}</strong> {t.posts}</div>
          </div>
        </div>

        <h5 className="mb-3 fw-bold">{isMyProfile ? t.myPosts : t.posts}</h5>
        {posts.length === 0 ? (
          <p className="text-muted text-center">{t.noPosts}</p>
        ) : (
          posts.map(post => (
            <PostCard key={post._id} post={post} onUpdate={(updated) => setPosts(posts.map(p => p._id === updated._id ? updated : p))} />
          ))
        )}
      </div>
      <BottomNav />
    </div>
  );
}

export default Profile;