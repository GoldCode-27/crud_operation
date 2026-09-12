import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
const AddEmployee = () => {
  const [employee, setEmployee] = useState({
    employee_id: "",
    employee_email: "",
    firstName: "",
    lastName: "",
  });

  const navigate = useNavigate();
  const BASE_URL = "http://localhost:3000";

  const onchangeHandling = (e) =>
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });

  const submitHandling = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:3000/add", employee)
      .then((res) => {
        console.log("Employee added:");
        setEmployee(res.data)
        navigate("/")

      })
      
      
      .catch((error) => {
        console.error("Error adding employee:", error);
      });
  };

  return (
    <div>
      <h1>Add Employee</h1>
      <form onSubmit={submitHandling}>
        <div>
          <label>Email:</label>
          <input type="email" name="email" onChange={onchangeHandling} />
        </div>

        <div>
          <label>First Name:</label>
          <input type="text" name="firstName" onChange={onchangeHandling} />
        </div>
        <div>
          <label>Last Name:</label>
          <input type="text" name="lastName" onChange={onchangeHandling} />
        </div>
        <button type="submit" >
          Add Employee
        </button>
      </form>
    </div>
  );
};

export default AddEmployee;
