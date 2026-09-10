const server = require('express');
const app = server();
const mysql = require('mysql2');
const axios = require('axios');
const cors = require('cors');

app.use(cors());

const url= 'http://localhost:3000'
app.listen(3000, ()=>{
    console.log("server is running on port " + url)
  
})

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'crud_db'
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);      
    }
    console.log('Connected to MySQL database');
});

app.get('/', (req, res)=>{
    const selectAllQuery = 'SELECT * FROM employee';
    connection.query(selectAllQuery,(err, results)=>{
        if(err){
            console.error('error when fetching all datas',err)
        }else{
            res.json(results)
        }
    })
})

app.get('/add',(req,res)=>{

    const InsertionQuery = 'insert into employee (id, email, firstName, lastName) values(?,?,?,?)';
    const values =[req.body.id, req.body.email, req.body.firstName, req.body.lastName];

    connection.query(InsertionQuery, values, (err, results)=>{
        if(err){
            console.error('error when inserting data',err)
        }else{
            res.json({message: 'data inserted succesfully'})
        }
    })

})


app.delete('/delete/:id', (req, res)=>{
    const employee_id = req.params.id;
    const deleteQuery = 'DELETE FROM employee WHERE id = ?';
    connection.query(deleteQuery, [employee_id], (err, results)=>{
        if(err){
            console.error('error when deleting data',err)
        }else{
            res.json({message: 'data deleted succesfully'})
        }
    })

});

app.put('/update/:id', (req, res) => {
    const id = req.params.id;
    const updateQuery = 'UPDATE employee SET email = ?, firstName = ?, lastName = ? WHERE id = ?';
    const values = [req.body.email, req.body.firstName, req.body.lastName, id];

    connection.query(updateQuery, values, (err, results) => {
        if (err) {
            
            return res.status(500).json({ error: err.message });
        }
        
        res.json({ message: 'Data updated successfully' });
    });
});

