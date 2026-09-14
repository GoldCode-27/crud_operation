const express = require("express");
const app = express();
const mysql = require("mysql2/promise");
const cors = require("cors");

app.use(cors());
app.use(express.json());

const PORT = 3000;

// MySQL Connection
const connection = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "crud_db",
});

const startConnection = async () => {
  try {
    await connection.getConnection();
    console.log("Connected to MySQL database");
  } catch (err) {
    console.error("Database connection failed:", err.message);
  }
};
startConnection();

// 1. Get All Users
app.get("/users", async (req, res) => {
  try {
    const [results] = await connection.query("SELECT * FROM employee");
    return res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Add User
app.post("/add", async (req, res) => {
  try {
    const InsertionQuery =
      "INSERT INTO employee (email, firstName, lastName) VALUES (?, ?, ?)";
    const values = [req.body.email, req.body.firstName, req.body.lastName];

    await connection.query(InsertionQuery, values);
    res.status(201).json({ message: "Data inserted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
});

// 3. Delete User
app.delete("/delete/:id", async (req, res) => {
  try {
    const employee_id = req.params.id;
    const deleteQuery = "DELETE FROM employee WHERE id = ?";
    await connection.query(deleteQuery, [employee_id]);

    return res.status(200).json({ message: "Data deleted successfully" });
  } catch (err) {
    console.error("Error when deleting data:", err);
    return res.status(500).json({ error: err.message });
  }
});

// 4. Get Single user
app.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const fetchQuery = "SELECT * FROM employee WHERE id = ?";
    const [results] = await connection.query(fetchQuery, [id]);

    if (results.length > 0) {
      return res.json(results[0]); 
    } else {
      return res.status(404).json({ message: "Employee not found" });
    }
  } catch (err) {
    console.error("Fetch Error:", err);
    return res.status(500).json({ error: err.message });
  }
});

// 5. Update User
app.put("/update/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updateQuery =
      "UPDATE employee SET email = ?, firstName = ?, lastName = ? WHERE id = ?";
    const values = [req.body.email, req.body.firstName, req.body.lastName, id];

    await connection.query(updateQuery, values);
    return res.json({ message: "Data updated successfully" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});