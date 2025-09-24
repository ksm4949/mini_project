import React, { useState, useEffect} from "react";
import Axios from "axios";
import { Box, TextField, Typography  } from "@mui/material";
import CommonTable from "../Component/CommonTable";
import Btn from "../Component/Btn";

const labelMap = {
    id: "No",
    name: "품명",
    output: "생산량",
    sales: "판매량",
    price: "가격"
};

function ManagementPage() {
    const [tableDatas, setTableDatas] = useState([]);
    const [headerDatas, setHeaderDatas] = useState([]);

    useEffect(() => {
      Axios.get('http://localhost:8000/api/get/management').then((res) => {
        const data = res.data;
        setTableDatas(data);

        const headers = Object.keys(data[0] || {}).map(key => ({
            id: key,
            label: labelMap[key] || key
        }));
        setHeaderDatas(headers);
      })
    }, [])
    const boardRefresh = () => {
      Axios.get('http://localhost:8000/api/get/management').then((res) => {
        const data = res.data;
        setTableDatas(data);

        const headers = Object.keys(data[0] || {}).map(key => ({
            id: key,
            label: labelMap[key] || key
        }));
        setHeaderDatas(headers);

        setFormData({
            id: '',
            name: '',
            output: 0,
            sales: 0,
            price: 0,
        });
      })
    }

    const [formData, setFormData] = useState({
        id: '',
        name: '',
        output: 0,
        sales: 0,
        price: 0
    });

    const handleFormChange = (e) => {
        const { name, value } = e.target;
            setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleRowClick = (row) => {
        if(row.id === formData.id) {
            setFormData({
                id: '',
                name: '',
                output: 0,
                sales: 0,
                price: 0,
            });
        } else {
            setFormData({
                id: row.id || '',
                name: row.name || '',
                output: row.output || 0,
                sales: row.sales || 0,
                price: row.price || 0,
            });

        }

    }

    const handleAddBtn = () => {
        if(formData.id != "") {
            alert("현재 선택된 데이터가 존재합니다. 추가하실 때는 해당 테이블을 다시 클릭하여 취소시켜주세요.")
            return;
        }

        if(formData.name == "") {
            alert("품명을 입력해주세요.")
            return;
        }
        
        if( isNaN(formData.output) ||
            isNaN(formData.sales) ||
            isNaN(formData.price) 
        ) {
            alert("생산량, 판매량, 가격에는 숫자를 입력해주세요.")
            return;
        }
        
        Axios.post('http://localhost:8000/api/insert/management', {
            name: formData.name,
            output: parseInt(formData.output),
            sales: parseInt(formData.sales),
            price: parseInt(formData.price)
        }).then(()=> {
            alert("추가 완료!");
            boardRefresh();
        })
    }
    const handleEditBtn = () => {
        if(formData.name == "") {
            alert("품명을 입력해주세요.")
            return;
        }
        
        if( isNaN(formData.id) || formData.id == "") {
            alert("수정할 데이터를 테이블에서 선택해주세요.")
            return;
        }
        if( isNaN(formData.output) ||
            isNaN(formData.sales) ||
            isNaN(formData.price) ) {
            alert("생산량, 판매량, 가격에는 숫자를 입력해주세요.")
            return;
        }
        Axios.put('http://localhost:8000/api/update/management', {
            id: parseInt(formData.id),
            name: formData.name,
            output: parseInt(formData.output),
            sales: parseInt(formData.sales),
            price: parseInt(formData.price)
        }).then(()=> {
            alert("수정 완료!");
            boardRefresh();
        })
    }
    const handleDeleteBtn = () => {
        if(formData.id === '') {
            alert("유효하지 않은 데이터입니다. 테이블에서 데이터를 선택해주세요.")
            return;
        }

        Axios.put('http://localhost:8000/api/delete/management', {
            id: parseInt(formData.id)
        }).then(()=> {
            alert("삭제 완료!");
            boardRefresh();
        })
    }

    return (
        <Box sx={{width: '98%', height: '42vh', display: 'flex', gap: '10px' }}>
            <Box 
                sx={{
                    bgcolor: 'white', 
                    width: '49%', 
                    // height: '84vh',
                    minHeight: '500px', 
                    borderRadius: '5px', 
                    border: '1px solid',
                    
                }}
            >
                <CommonTable  
                    rowDatas={tableDatas} 
                    headerDatas={headerDatas} 
                    onRowClick={handleRowClick}
                />
            </Box>
            <Box 
                sx={{
                    bgcolor: 'white', 
                    width: '49%', 
                    // height: '84vh', 
                    minHeight: '500px', 
                    borderRadius: '5px', 
                    border: '1px solid'
                }}
            >
                <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <Typography sx={{fontSize: '20px', marginLeft: '15px', fontWeight: 'bold'}}>#데이터 관리</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', margin: '10px', gap: '5px'}}>
                        <Btn title="추가" bgColor="green" onClick={handleAddBtn} />
                        <Btn title="수정" onClick={handleEditBtn} />
                        <Btn title="삭제" bgColor="red" onClick={handleDeleteBtn} />
                    </Box>
                </Box>
                <Box 
                    sx={{ 
                        width: '20%',
                        minWidth: '200px', 
                        display: 'flex', 
                        flexDirection: 'column',
                        marginLeft: '10px'
                    }}
                >
                    <TextField 
                        label="No" 
                        name="id"
                        value={formData.id}
                        onChange={handleFormChange}
                        margin="normal"
                        disabled
                    />
                    <TextField 
                        label="품명" 
                        name="name"
                        value={formData.name}
                        onChange={handleFormChange}
                        margin="normal"
                    />
                    <TextField 
                        label="생산량" 
                        name="output"
                        value={formData.output}
                        onChange={handleFormChange}
                        margin="normal"
                    />
                    <TextField 
                        label="판매량" 
                        name="sales"
                        value={formData.sales}
                        onChange={handleFormChange}
                        margin="normal"
                    />
                    <TextField 
                        label="가격" 
                        name="price"
                        value={formData.price}
                        onChange={handleFormChange}
                        margin="normal"
                    />

                </Box>
            </Box>
        </Box>
    )
}

export default ManagementPage;