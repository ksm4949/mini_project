const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const app = express();
const PORT = 8000;

const db = mysql.createConnection({
    host: "localhost",
    port: '3306',
    user: "root",
    password: "1234",
    database: "dashboard"
});

db.connect(err => { 
    if(err) console.log("MySQL 연결 실패: ", err);
    else console.log("MySQL가 연결되었습니다!: ");
});

app.use(cors()); // 프론트는 포트가 3000, 백은 8000이라 다른 포트에서 오는 API요청을 막는것을 허용하기 위함
app.use(express.json()); // 프론트에서 보낸 json 데이터를 백에서 req.body로 사용가능하게함

// GET
app.get("/api/get/menu", (req, res) => {
    const sqlQuery = `
        SELECT * 
        FROM menudata 
        WHERE yndel = 'N' 
    `;
    db.query(sqlQuery, (err, result) => {
        if(err) {
            // console.error('Get 실패', err);
            return res.status(500).send('Get 실패');
        }
        // console.log("Get 성공", result)
        res.send(result);
    })
})
app.get("/api/get/management", (req, res) => {
    const sqlQuery = `
        SELECT id, name, output, sales, price 
        FROM management 
        WHERE yndel = 'N' 
    `;
    db.query(sqlQuery, (err, result) => {
        if(err) {
            // console.error('Get 실패', err);
            return res.status(500).send('Get 실패');
        }
        // console.log("Get 성공", result)
        res.send(result);
    })
})

// INSERT
app.post("/api/insert/management", (req,res) => {
    const name = req.body.name;
    const output = req.body.output;
    const sales = req.body.sales;
    const price = req.body.price;
    const sqlQuery = "INSERT INTO management (name, output, sales, price) VALUES (?,?,?,?)";
    db.query(sqlQuery, [name, output, sales, price], (err, result) => {
        if(err) {
            // console.error('Insert 실패', err);
            return res.status(500).send('DB Insert 실패');
        }
        // console.log("INSERT 성공", result)
        res.send('succ');
    });
})



// 수정
app.put("/api/update/management", (req, res) => {
    const { id, name, output, sales, price} = req.body;
    const sqlQuery = `
    UPDATE management 
    SET name = ?,
        output = ?,
        sales = ?,
        price = ?
    WHERE id = ?
    `;
    db.query(sqlQuery, [name, output, sales, price, id ], (err, result) => {
        if(err) {
            // console.error('수정 실패', err);
            return res.status(500).send('DB 수정 실패');
        }
        // console.log("수정 성공", result)
        res.send(result);
    })
})

// 삭제
app.put("/api/delete/management", (req, res) => {
    const { id } = req.body;
    const sqlQuery = `
    UPDATE management 
    SET yndel = 'Y'
    WHERE id = ?
    `;
    db.query(sqlQuery, [id], (err, result) => {
        if(err) {
            // console.error('삭제 실패', err);
            return res.status(500).send('DB 삭제 실패');
        }
        // console.log("삭제 성공", result)
        res.send(result);
    })
})

app.listen(PORT, ()=> {
    console.log(`포트 ${PORT}번으로 서버를 열었습니다.`)
}) // 서버가 해당 포트번호로 요청을 수신함