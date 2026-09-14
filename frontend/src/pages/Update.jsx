import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Update = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [employee, setEmployee] = useState({
    email: '',
    firstName: '',
    lastName: '',
  });

  const BASE_URL = "http://localhost:3000";

  useEffect(() => {
    axios
      .get(`${BASE_URL}/${id}`)
      .then((res) => {
        setEmployee({
          email: res.data.email || '',
          firstName: res.data.firstName || '',
          lastName: res.data.lastName || '',
        });
      })
      .catch((err) => {
        console.error("Error fetching employee data:", err);
      });
  }, [id]);

  const changeHandler = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = (event) => {
    event.preventDefault();

    axios
      .put(`${BASE_URL}/update/${id}`, employee)
      .then((res) => {
        console.log(res.data.message);
        navigate('/'); 
      })
      .catch((err) => {
        console.error("Error updating employee:", err);
      });
  };

  return (
    <div>
      <h1>Update Employee</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={employee.email}
            onChange={changeHandler}
          />
        </div>
        <div>
          <label>First Name:</label>
          <input
            type="text"
            value={employee.firstName}
            name="firstName"
            onChange={changeHandler}
          />
        </div>
        <div>
          <label>Last Name:</label>
          <input
            type="text"
            value={employee.lastName}
            name="lastName"
            onChange={changeHandler}
          />
        </div>

        <button type="submit">Update</button>
      </form>
    </div>
  )
}

export default Update
