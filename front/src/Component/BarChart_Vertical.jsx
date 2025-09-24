import React from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell
} from "recharts";
import {
    Paper, Typography, Box, Card
} from '@mui/material';

function BarChart_Vertical(props) {
    const { title, data, yName, key1, key1Name } = props;
    return (
        <Card>
            <Typography variant="h6" sx={{ margin: '10px'}}>
                {title}
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data} layout="vertical">
                    <CartesianGrid />
                    <XAxis type="number" 
                        tickFormatter={(value) => {
                            if(value >= 1000000) return (value / 1000000).toFixed(1)+'M';
                            if(value >= 1000) return (value / 1000).toFixed(1)+'K';
                            return value;
                        }}
                    />
                    <YAxis 
                        type="category" 
                        dataKey={yName}
                        
                    />
                    <Tooltip 
                        formatter={(value) => {
                            if(typeof value === 'number') {
                                return value.toLocaleString();
                            }
                            return value;
                        }}
                    />
                    <Legend />
                    <Bar dataKey={key1} fill="#1976d2" name={key1Name} >
                        {data.map((entry, index) => {
                            let fillColor = '#388e3c';
                            if(entry.total >= 10000000) {
                                fillColor = '#d32f2f'
                            } else if(entry.total >= 5000000) {
                                fillColor = '#f57c00'
                            }
                            return <Cell key={`cell-${index}`} fill={fillColor} />;
                        }

                        )}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </Card>
    )
};

export default BarChart_Vertical;