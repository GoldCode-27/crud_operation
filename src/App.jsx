import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'

import AddEmployee from './pages/AddEmployee'
import Home from './pages/Home'
import Update from './pages/Update'

function App() {
  
  return (
<>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/add" element={<AddEmployee />} />
      <Route path="/update/:id" element={<Update />} />


      
    </Routes>

    <Link to="/add">Add Employee</Link>
    <Link to="/update/:id">Update Employee</Link>




    </>
    
  )
}

export default App
