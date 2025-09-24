import React, {useState} from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
} from '@mui/material';


function CommonTable(props) {
    const { headerDatas, rowDatas, onRowClick } = props;

    const defaultRowsPerPageOptions = [5, 10, 20]; 
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(defaultRowsPerPageOptions[0]);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };
    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0); // 페이지 리셋
    };
    const paginatedData = rowDatas.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <>
            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            { headerDatas.map((item,index) => (
                                <TableCell 
                                    sx={{bgcolor: 'black', color:'white'}}
                                    key={index} 
                                    align="center"
                                 >{item.label}</TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {/* {rowDatas.map((row, rowIndex) => ( */}
                        {paginatedData.map((row, rowIndex) => (
                            <TableRow 
                                key={rowIndex}
                                onClick={()=> onRowClick && onRowClick(row)}
                                sx={{
                                    cursor: 'pointer',
                                    backgroundColor: rowIndex % 2 === 0 ? '#fff' : '#f1eeeeff',
                                    '&:hover': {
                                        backgroundColor: '#e0f7fa',
                                    }
                                }}
                            >
                                {headerDatas.map((col, colIndex) => (
                                    <TableCell className="body" key={colIndex} align="center">
                                        {row[col.id]}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={defaultRowsPerPageOptions}
                component="div"
                count={rowDatas.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </>
    )
}

export default CommonTable;