import React from 'react'
import { useState, useEffect } from 'react'

const Home = ()=> {
  const [employee, setEmployee] = useState({
    employee_id: '',
    employee_email: '',
    password: '',
    firstName: '',
    lastName: ''
  });

  useEffect(() => {
    // Fetch employee data from the backend API
   axios.get('http://localhost:3000/')
    .then((response) => {
      setEmployee(response.data);
    })
    .catch((error) => {
      console.error('Error fetching employee data:', error);
    });
  }, []);


  const DeleteHandling =(id) =>{
        fetch(`http://localhost:3000/delete/${id}`, {
            method: 'DELETE'
        })
        .then((response) => response.json())
        .then((data) => {
            console.log('Employee deleted:', data);
           
        })
        .catch((error) => {
            console.error('Error deleting employee:', error);
        });

        window.location.reload();
  }

  return (
    <div>
      <h1>Home</h1>
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>

          {employee.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>{employee.employee_email}</td>
              <td>
                <button onClick={() => UpdateHandling(employee.id)}>Edit</button>
                <button onClick={() => DeleteHandling(employee.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
    
    


      </div>
    )}


export default Home
