import React from "react";
import Box from '@mui/material/Box';

function TitleLayout(props) {
    const { title } = props;

    return (
        <Box sx={{
            width: "100vw",
            height: "10vh",
            bgcolor: 'black',
            color: 'white',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '42px',
        }}>
            {title}
        </Box>
    )

}

export default TitleLayout;