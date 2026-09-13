
import AddEmployee from './pages/AddEmployee'
import Home from './pages/Home'
import {Routes, Route, Link} from'react-router'
import Update from './pages/Update'
function App() {
  return (
    <>
  
<Routes>
<Route path='/' element={<Home />} />
<Route path='/addEmployee' element={<AddEmployee />} />
<Route path='/update/:id' element={<Update />} />
<Route path='/delete/:id' element={<delete/>}/>
</Routes>


    </>
    
  )
}

export default App
