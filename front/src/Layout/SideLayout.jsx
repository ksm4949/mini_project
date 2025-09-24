import React from "react";
import Box from '@mui/material/Box';

function SideLayout(props) {
    const { children } = props;
    return (
        <Box 
            sx={{
                display: 'flex',
                flexDirection: 'column',
                // justifyContent: 'center',
                alignItems: 'center',
                width: '15vw',
                height: '90vh',
                bgcolor: '#c2c17dff',
            }}
        >
            {children}
        </Box>
    );
}

export default SideLayout;