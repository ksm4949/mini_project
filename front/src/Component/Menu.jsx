import React from "react";
import { useNavigate } from 'react-router-dom';
import { 
    Paper,
    MenuList,
    MenuItem,
    ListItemText,
    Divider
} from '@mui/material';

function Menu(props) {
    const { datas } = props;
    const navigate = useNavigate();

    return (
        <Paper sx={{ width: '95%', marginTop: 1}}>
            <MenuList>
                { datas.map((item, index) => (
                    <MenuItem
                        sx={index > 0 ? {borderTop: '0.5px solid'} : {}} 
                        key={index}  
                        onClick={() => navigate(item.path)}>
                        <ListItemText primary={item.title} />
                    </MenuItem>
                    
                ))}
            </MenuList>
        </Paper>
    )
}

export default Menu;