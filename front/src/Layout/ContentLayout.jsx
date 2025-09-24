import React from "react";
import Box from '@mui/material/Box';

function ContentLayout(props) {
    const { children } = props;
    return (
        <Box 
            sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                width: '85vw',
                height: '90vh',
                bgcolor: '#f3fbc7ff',
            }}
        >
            {children}
        </Box>
    );
}

export default ContentLayout;