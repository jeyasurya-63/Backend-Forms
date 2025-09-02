import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Login from './components/Login'
import Signup from './components/Signup'
import Success from './components/Success'
import Fail from './components/Fail'

function App() {
  return (
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Login/>}/>
    <Route path="/Signup" element={<Signup/>}/>
    <Route path="/Success" element={<Success/>}/>
    <Route path="/Fail" element={<Fail/>}/>
        
   
   </Routes>
   </BrowserRouter>
  )
}

export default App