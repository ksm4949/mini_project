import React, {useState, useEffect} from "react";
import Axios from "axios";
import { Box } from "@mui/material";
import BarChart_Two from "../Component/BarChart_Two";
import BarChart_Vertical from "../Component/BarChart_Vertical";

function MainPage() {
    const [tableDatas, setTableDatas] = useState([]);
    useEffect(() => {
      Axios.get('http://localhost:8000/api/get/management').then((res) => {
        const data = res.data;
        const result = data.map(item => ({
            ...item,
            total: item.sales * item.price
        }));
        
        setTableDatas(result);
      })
    }, [])

    return (
        <Box 
            sx={{
                width: '98%', 
                bgcolor: 'white',  
                borderRadius: '5px', 
                border: '1px solid',
                height: '85vh'
            }}
        >
            <Box 
                sx={{
                    width: '98%', marginLeft: '10px', marginTop: '10px'
                }}
            >
                <BarChart_Two 
                    title="제품별 생산량/판매량" 
                    data={tableDatas}
                    xName="name" 
                    key1="output"
                    key1Name="생산량"
                    key2="sales"
                    key2Name="판매량"
                />
                <BarChart_Vertical 
                    title="제품별 판매 총액"
                    data={tableDatas}
                    yName="name"
                    key1="total"
                    key1Name="총액"
                />
            </Box>
        </Box>
    )
}

export default MainPage;