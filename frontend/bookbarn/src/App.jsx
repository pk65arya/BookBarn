import React from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AddEditBook from './pages/AddEditBook';
import About from './pages/About';



function App() {


  return (
        <BrowserRouter>
        <NavBar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/add' element={<AddEditBook/>}/>
          <Route path='/about' element={<About/>}/>
        </Routes>
        
        </BrowserRouter>
  )
}

export default App
