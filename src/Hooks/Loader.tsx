import React from 'react';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { Typography } from '@mui/material';

interface LoaderProps {
    message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: 'calc(100vh - 100px)',
            }}
        >
            <CircularProgress color="success" thickness={4} />
            <Typography variant="h6" mt={2}>
                {message}
            </Typography>
        </Box>
    );
};

export default Loader;
