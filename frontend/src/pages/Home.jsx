import{ useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';
const Home = () => {
  const [users, setUsers] = useState([]);

  const BASE_URL = "http://localhost:3000";
  const navigate = useNavigate();
    useEffect(() => {
    const fetch = async ()=>{
      const response = await axios(`${BASE_URL}/users`);
      setUsers(response.data);
      console.log(users)
    }
    fetch();
}, []);

const deleteHandle = (id)=>{
 axios.delete(`${BASE_URL}/delete/${id}`).then((res)=>{
  console.log(res);
 })
 window.location.reload();
}

return (
  <>
    <table border={1}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Fname</th>
            <th>name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {
            users.map((user, index)=>(
          <tr key={index}>
            <td>{user.id}</td>
            <td>{user.firstName}</td>
            <td>{user.lastName}</td>
            <td>{user.email}</td>
            <td>
              <button onClick={()=>navigate(`/update/${user.id} `)} >Edit</button>
              <button onClick={()=>deleteHandle(user.id)}>Delete</button>
            </td>
           </tr>
            ))
          }
        </tbody>
      </table>
    </>
  )
}
export default Home;