import React from 'react';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <AppBar position="sticky" color="default" elevation={1} sx={{ bgcolor: 'white' }}>
            <Container maxWidth="sm">
                <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
                    <Typography
                        variant="h6"
                        component={RouterLink}
                        to="/"
                        sx={{
                            textDecoration: 'none',
                            color: '#6366f1',
                            fontWeight: 800,
                            letterSpacing: '-1px'
                        }}
                    >
                        Nexus
                    </Typography>
                    <Box>
                        {user ? (
                            <>
                                <Button component={RouterLink} to="/" color="inherit">Feed</Button>
                                <Button onClick={handleLogout} color="inherit">Logout</Button>
                            </>
                        ) : (
                            <>
                                <Button component={RouterLink} to="/login" color="inherit">Login</Button>
                                <Button component={RouterLink} to="/signup" variant="contained" sx={{ ml: 1, bgcolor: '#6366f1' }}>Signup</Button>
                            </>
                        )}
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default Navbar;
