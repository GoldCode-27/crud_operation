const server = require("express");
const app = server();
const mysql = require("mysql2/promise");
const axios = require("axios");
const cors = require("cors");

app.use(cors());
app.use(server.json());

const url = "http://localhost:3000";
app.listen(3000, () => {
  console.log("server is running on port " + url);
});

const connection = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "crud_db",
});

const startConnecion = async () => {
  const connectionCheck = await connection.getConnection();
  console.log("Connected to MySQL database");
};

startConnecion();

//for createconnection with mysql driver only by applying callback function
// app.get("/users", (req, res) => {
//   connection.query("SELECT * FROM employee", (err, results) => {
//     // Callback function error
//     if (err) return res.status(500).json(err);
//     return res.json(results);
//   });
// });

app.get("/users", async (req, res) => {
  try {
    const [results] = await connection.query("SELECT * FROM eployee");
    
    return res.json(results);
  } catch (err) {
    res.status(500).json({
         failed: err.message 
        });
  }
});

app.post("/add/:id", async (req, res) => {
    try{

  const InsertionQuery = "insert into employee (id, email, firstName, lastName) values(?,?,?,?)";
  const values = [
    req.params.id,
    req.body.email,
    req.body.firstName,
    req.body.lastName,
  ];

  const add = await connection.query(InsertionQuery, values);
  res.json({ message: "data inserted succesfully" });
    }catch (err) {
    console.error(err); 
    return res.status(500).json({ error: err.message });
    }  
}   
)

app.delete("/delete/:id", async (req, res) => {
    try{
     const employee_id = req.params.id;
     const deleteQuery = "DELETE FROM employee WHERE id = ?";
     const response = await connection.query(deleteQuery, [employee_id]);

    //  console.log(response);
     return res.json({ message: "data deleted succesfully" });
    }catch{
    if (err) {
      console.error("error when deleting data", err);
    } 
   }
  });


app.put("/update/:id", (req, res) => {
  const id = req.params.id;
  const updateQuery =
    "UPDATE employee SET email = ?, firstName = ?, lastName = ? WHERE id = ?";
  const values = [req.body.email, req.body.firstName, req.body.lastName, id];

  connection.query(updateQuery, values, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ message: "Data updated successfully" });
  });
});
