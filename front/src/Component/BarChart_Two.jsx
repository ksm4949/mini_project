import React from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";
import {
    Paper, Typography, Box, Card
} from '@mui/material';

function BarChart_Two(props) {
    const { title, data, xName, key1, key1Name, key2, key2Name } = props;
    return (
        <Card>
            <Typography variant="h6" sx={{ margin: '10px'}}>
                {title}
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <CartesianGrid />
                    <XAxis dataKey={xName} />
                    <YAxis />
                    <Tooltip 
                        formatter={(value) => {
                                if(typeof value === 'number') {
                                    return value.toLocaleString();
                                }
                                return value;
                            }}
                    />
                    <Legend />
                    <Bar dataKey={key1} fill="#1976d2" name={key1Name} />
                    <Bar dataKey={key2} fill="#f57c00" name={key2Name} />
                </BarChart>
            </ResponsiveContainer>
        </Card>
    )
};

export default BarChart_Two;