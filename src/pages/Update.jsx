import React from 'react'
import {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Update = ()=> {
  const { id } = useParams();
  const [employee, setEmployee] = useState({
    id: '',
    email: '',
    firstName:'',
    lastName:'',
  });

  useEffect(() => {
    axios.get(`/update/${id}`)
    .then((res)=>{
      setEmployee(res.data);
    })

  }, [id]);

  return (
    <div>
      <h1>Update Employee</h1>
      <form>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={employee.email}
            onChange={(e) => setEmployee({...employee, email: e.target.value})}
          />
        </div>
        <div>
          <label htmlFor="firstName">First Name:</label>
          <input
            type="text"
            id="firstName"
            value={employee.firstName}
            onChange={(e) => setEmployee({...employee, firstName: e.target.value})}
          />
        </div>
        <div>
          <label htmlFor="lastName">Last Name:</label>
          <input
            type="text"
            id="lastName"
            value={employee.lastName}
            onChange={(e) => setEmployee({...employee, lastName: e.target.value})}
          />
        </div>
      </form>
    </div>
  )
}

export default Update
