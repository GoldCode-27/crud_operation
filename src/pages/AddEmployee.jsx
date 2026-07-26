import React from 'react'
import { useState, useEffect } from 'react'




const AddEmployee = ()=> {
  const [employee, setEmployee] = useState({
    employee_id: '',
    employee_email: '',
    password: '',
    firstName: '',
    lastName: ''
  });
  return (
    <div>
      <h1>Add Employee</h1>
      <form>
        <div>
          <label>Employee ID:</label>
          <input
            type="text"
            value={employee.employee_id}
            onChange={(e) => setEmployee({...employee, employee_id: e.target.value})}
          />
        </div>
        <div>
          <label>Employee Email:</label>
          <input
            type="email"
            value={employee.employee_email}
            onChange={(e) => setEmployee({...employee, employee_email: e.target.value})}
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={employee.password}
            onChange={(e) => setEmployee({...employee, password: e.target.value})}
          />
        </div>
        <div>
          <label>First Name:</label>
          <input
            type="text"
            value={employee.firstName}
            onChange={(e) => setEmployee({...employee, firstName: e.target.value})}
          />
        </div>
        <div>
          <label>Last Name:</label>
          <input
            type="text"
            value={employee.lastName}
            onChange={(e) => setEmployee({...employee, lastName: e.target.value})}
          />
        </div>
      </form>
    </div>
  )
}

export default AddEmployee
