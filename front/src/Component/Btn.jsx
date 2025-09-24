import React from "react";
import {
    Button
} from "@mui/material"

function Btn(props) {
    const {title, onClick, bgColor, fcolor} = props;
    return (
        <Button 
            variant="contained" 
            onClick={onClick}
            sx={{
                backgroundColor: bgColor || '#1565C0',
                color: fcolor || 'white'
            }}
        >
            {title}
        </Button>
    )
}

export default Btn;