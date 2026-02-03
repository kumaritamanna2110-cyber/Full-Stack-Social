import React, { useState, useEffect } from 'react';
import { Container, Box, Typography, Button, CircularProgress } from '@mui/material';
import PostCard from '../components/PostCard';
import CreatePost from '../components/CreatePost';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Feed = () => {
    const { user } = useAuth();
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);

    const fetchPosts = async (pageNum = 1, append = false) => {
        setLoading(true);
        try {
            const res = await api.get(`/posts?page=${pageNum}&limit=5`);
            if (append) {
                setPosts(prev => [...prev, ...res.data.posts]);
            } else {
                setPosts(res.data.posts);
            }
            setTotalPages(res.data.pages);
            setPage(pageNum);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handlePostCreated = () => {
        fetchPosts(1, false);
    };

    const handleUpdatePost = (updatedPost) => {
        setPosts(posts.map(p => p._id === updatedPost._id ? updatedPost : p));
    };

    return (
        <Container maxWidth="sm" sx={{ py: 4 }}>
            {user && <CreatePost onPostCreated={handlePostCreated} />}

            <Box sx={{ mb: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-0.5px' }}>
                    Trending Updates
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    The latest from your network
                </Typography>

                {posts.map(post => (
                    <PostCard key={post._id} post={post} onUpdate={handleUpdatePost} />
                ))}

                {loading && (
                    <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
                        <CircularProgress size={24} />
                    </Box>
                )}

                {page < totalPages && !loading && (
                    <Box sx={{ textAlign: 'center', mt: 3 }}>
                        <Button
                            onClick={() => fetchPosts(page + 1, true)}
                            sx={{ color: '#6366f1', fontWeight: 700 }}
                        >
                            Load More Updates
                        </Button>
                    </Box>
                )}
            </Box>
        </Container>
    );
};

export default Feed;
