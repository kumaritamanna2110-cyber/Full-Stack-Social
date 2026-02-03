import React, { useState } from 'react';
import { Paper, Box, TextField, Button, IconButton, Typography } from '@mui/material';
import { Image, Send } from '@mui/icons-material';
import api from '../utils/api';

const CreatePost = ({ onPostCreated }) => {
    const [text, setText] = useState('');
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!text.trim() && !image) return;

        setLoading(true);
        const formData = new FormData();
        formData.append('text', text);
        if (image) formData.append('image', image);

        try {
            await api.post('/posts', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setText('');
            setImage(null);
            setImagePreview(null);
            onPostCreated();
        } catch (err) {
            console.error(err);
            alert('Failed to create post');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Paper elevation={1} sx={{ p: 3, mb: 4, borderRadius: 5, border: '1px solid #e2e8f0' }}>
            <Typography variant="h6" sx={{ color: '#6366f1', fontWeight: 800, mb: 2, fontSize: '1.2rem' }}>
                Share Update
            </Typography>
            <Box component="form" onSubmit={handleSubmit}>
                <TextField
                    fullWidth
                    multiline
                    rows={3}
                    placeholder="Write an update or share progress..."
                    variant="outlined"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    sx={{
                        mb: 2,
                        '& .MuiOutlinedInput-root': {
                            bgcolor: '#f8fafc',
                            borderRadius: 3
                        }
                    }}
                />

                {imagePreview && (
                    <Box sx={{ mb: 2, position: 'relative' }}>
                        <img src={imagePreview} alt="Preview" style={{ width: '100%', borderRadius: 12 }} />
                        <Button
                            size="small"
                            color="error"
                            variant="contained"
                            onClick={() => { setImage(null); setImagePreview(null); }}
                            sx={{ position: 'absolute', top: 10, right: 10, borderRadius: 100, minWidth: 30 }}
                        >
                            X
                        </Button>
                    </Box>
                )}

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Button
                        component="label"
                        startIcon={<Image />}
                        sx={{ color: '#64748b' }}
                    >
                        Photo
                        <input type="file" hidden accept="image/*" onChange={handleImageChange} />
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={loading || (!text.trim() && !image)}
                        startIcon={<Send />}
                        sx={{
                            bgcolor: '#6366f1',
                            borderRadius: 100,
                            px: 3,
                            '&:hover': { bgcolor: '#4f46e5' }
                        }}
                    >
                        Post
                    </Button>
                </Box>
            </Box>
        </Paper>
    );
};

export default CreatePost;
