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
    const [results] = await connection.query("SELECT * FROM employee");

    // console.log(results);
    return res.json(results);
  } catch (err) {
    res.status(500).json({
      failed: err.message,
    });
  }
});

app.post("/add", async (req, res) => {
  try {
    const InsertionQuery =
      "insert into employee (email, firstName, lastName) values(?,?,?)";
    const values = [
      // req.params.id,
      req.body.email,
      req.body.firstName,
      req.body.lastName,
    ];

    const add = await connection.query(InsertionQuery, values);
    res.status(201).json({
       message: "data inserted succesfully" 
      });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
       error: err.message 
      });
  }
});

app.delete("/delete/:id", async (req, res) => {
  try {
     
    //
    const employee_id = req.params.id;
    const deleteQuery = "DELETE FROM employee WHERE id = ?";
    await connection.query(deleteQuery, [employee_id]);
    console.log(`Deleted ID: ${employee_id}`);


    return res.status(200).json({
       message: "data deleted successfully" 
      });

  } catch (err) {
    console.error("error when deleting data:", err);
    //sending response for the client
    return res.status(500).json({
       error: err.message 
      });
  }
});

app.get("/:id", async (req, res)=>{
  const id = req.params.id;
  // const {email, firstName, lastName} = req.body;
  const fetchQuery = "select* from employee where id = ? ";

 await connection.query(fetchQuery , [id] );
})

app.put("/update/:id", async (req,res) => {
  try {
    const {id} = req.params;
    const updateQuery =
      "UPDATE employee SET email = ?, firstName = ?, lastName = ? WHERE id = ?";
    const values = [
      req.body.email,
      req.body.firstName,
      req.body.lastName,
      id ,
    ];

    const updateEecution= await connection.query(updateQuery, values);
    return res.json({
      message: "Data updated successfully",
    });

  } catch (error) {
    if (error) {
      return res.status(500).json({
        something_went_wrong:error.message
      });
    }
  }
});
