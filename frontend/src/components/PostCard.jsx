import React, { useState } from 'react';
import { Box, Typography, Avatar, IconButton, TextField, Button, Divider } from '@mui/material';
import { Favorite, FavoriteBorder, ChatBubbleOutline, Share } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const PostCard = ({ post, onUpdate }) => {
    const { user } = useAuth();
    const [commentText, setCommentText] = useState('');
    const [showComments, setShowComments] = useState(false);

    const isLiked = user && post.likes.includes(user.id);

    const handleLike = async () => {
        if (!user) return alert('Please login to like');
        try {
            const res = await api.post(`/posts/${post._id}/like`);
            onUpdate(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleComment = async (e) => {
        e.preventDefault();
        if (!user) return alert('Please login to comment');
        if (!commentText.trim()) return;
        try {
            const res = await api.post(`/posts/${post._id}/comment`, { text: commentText });
            onUpdate(res.data);
            setCommentText('');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <article className="post-card">
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <div className="avatar-frame">
                    <img src={`https://ui-avatars.com/api/?name=${post.username}&background=6366f1&color=fff&bold=true`} alt="avatar" />
                </div>
                <Box sx={{ ml: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{post.username}</Typography>
                    <Typography variant="caption" color="text.secondary">
                        {new Date(post.createdAt).toLocaleString()}
                    </Typography>
                </Box>
            </Box>

            <Typography variant="body1" sx={{ color: '#334155', mb: 2, whiteSpace: 'pre-wrap' }}>
                {post.text}
            </Typography>

            {post.imageUrl && (
                <div className="media-asset">
                    <img src={`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}${post.imageUrl}`} alt="post" />
                </div>
            )}

            <Divider sx={{ mb: 1 }} />

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <IconButton onClick={handleLike} size="small" color={isLiked ? "primary" : "default"}>
                    {isLiked ? <Favorite sx={{ color: '#6366f1' }} /> : <FavoriteBorder />}
                    <Typography variant="caption" sx={{ ml: 0.5 }}>{post.likes.length}</Typography>
                </IconButton>
                <IconButton onClick={() => setShowComments(!showComments)} size="small">
                    <ChatBubbleOutline />
                    <Typography variant="caption" sx={{ ml: 0.5 }}>{post.comments.length}</Typography>
                </IconButton>
                <IconButton size="small" sx={{ ml: 'auto' }}>
                    <Share />
                </IconButton>
            </Box>

            {showComments && (
                <Box sx={{ mt: 2 }}>
                    <Divider sx={{ mb: 2 }} />
                    {post.comments.map((comment, index) => (
                        <Box key={index} sx={{ mb: 1.5 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: '0.8rem' }}>
                                {comment.username}
                            </Typography>
                            <Typography variant="body2" sx={{ color: '#475569' }}>
                                {comment.text}
                            </Typography>
                        </Box>
                    ))}

                    {user ? (
                        <Box component="form" onSubmit={handleComment} sx={{ display: 'flex', mt: 2, gap: 1 }}>
                            <TextField
                                size="small"
                                fullWidth
                                placeholder="Add a comment..."
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                sx={{ bgcolor: '#f8fafc' }}
                            />
                            <Button type="submit" variant="contained" size="small" sx={{ bgcolor: '#6366f1' }}>
                                Post
                            </Button>
                        </Box>
                    ) : (
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                            Login to comment
                        </Typography>
                    )}
                </Box>
            )}
        </article>
    );
};

export default PostCard;
