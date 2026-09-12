import React from 'react'
import {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Update = ()=> {
  const navigate = useNavigate();
  const  {id}  = useParams();
  const [employee, setEmployee] = useState({
    email: '',
    firstName:'',
    lastName:'',
  });

  const BASE_URL = "http://localhost:3000/"

  useEffect(() => {
    axios.get("http://localhost:3000/" + id)
    .then((res)=>{
      setEmployee(res.data);
    })

  }, [id]);

  const handleSubmit = (event) =>{
    event.preventDefault();

    axios.put(`http://localhost:3000/update`+ id , employee)
    .then((res)=>{
      console.log(res.data);

      // Redirect to the home page or show a success message
      
      navigate('/');
    })
  }

  const changeHandler = (e)=>({
...employee, [e.target.name]: e.target.value
    
    })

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
